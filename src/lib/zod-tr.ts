import { z } from "zod";

const tr = z.locales.tr().localeError;

/**
 * Doğrulama hataları kullanıcıya Türkçe ve sade gösterilir. Zod'un hazır Türkçe iletileri
 * ("beklenen string, alınan undefined") geliştiriciye göredir; burada günlük dile çevrilir.
 * Şemada özel ileti yazılmışsa o kullanılır.
 */
z.config({
  localeError: (issue) => {
    switch (issue.code) {
      case "invalid_type":
        return issue.input === undefined || issue.input === null || issue.input === "" ? "Bu alanı doldurun." : issue.expected === "number" || issue.expected === "int" ? "Rakamla yazın." : "Geçerli bir değer girin.";
      case "invalid_value":
        return issue.input === undefined || issue.input === null || issue.input === "" ? "Bir seçim yapın." : "Listeden geçerli bir seçim yapın.";
      case "too_small":
        if (issue.origin === "string") return Number(issue.minimum) <= 1 ? "Bu alanı doldurun." : `En az ${issue.minimum} karakter yazın.`;
        if (issue.origin === "array" || issue.origin === "set") return `En az ${issue.minimum} seçim yapın.`;
        if (issue.origin === "number" || issue.origin === "int") return issue.inclusive ? `En az ${issue.minimum} olmalı.` : `${issue.minimum} değerinden büyük olmalı.`;
        return "Değer izin verilenden küçük.";
      case "too_big":
        if (issue.origin === "string") return `En fazla ${issue.maximum} karakter yazabilirsiniz.`;
        if (issue.origin === "array" || issue.origin === "set") return `En fazla ${issue.maximum} seçim yapabilirsiniz.`;
        if (issue.origin === "number" || issue.origin === "int") return issue.inclusive ? `En fazla ${issue.maximum} olabilir.` : `${issue.maximum} değerinden küçük olmalı.`;
        return "Değer izin verilenden büyük.";
      case "invalid_format":
        if (issue.format === "email") return "Geçerli bir e-posta adresi yazın.";
        if (issue.format === "url") return "Geçerli bir bağlantı yazın (https:// ile başlamalı).";
        if (issue.format === "uuid" || issue.format === "guid") return issue.input === "" ? "Bir seçim yapın." : "Listeden geçerli bir seçim yapın.";
        return "Bu alanın biçimi hatalı.";
      case "invalid_union":
        return "Geçerli bir değer girin.";
      default:
        return tr(issue);
    }
  },
});
