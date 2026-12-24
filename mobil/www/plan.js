/*
 * Çevrimdışı ekran: sitenin son açılışta telefona yazdığı özeti gösterir (biçim: src/server/queries/offline-summary.ts).
 * Çıkış yapılınca özet silinir; o zaman yalnızca bağlantı uyarısı görünür.
 */
(function () {
  var START = "https://dugunos.com/uygulama";
  var bridge = window.Capacitor;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  var retry = function () { location.replace(START); };

  $("tekrar").addEventListener("click", retry);
  window.addEventListener("online", function () { setTimeout(retry, 800); });
  if (navigator.onLine) {
    $("baslik").textContent = "Sayfa açılamadı";
    $("aciklama").textContent = "Bağlantı kurulamadı ya da sayfa artık yok.";
    $("tekrar").textContent = "Başlangıca dön";
  }

  function countdown(date) {
    var p = date.split("-").map(Number);
    var now = new Date();
    var days = Math.round((Date.UTC(p[0], p[1] - 1, p[2]) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    return days > 0 ? days + " gün kaldı" : days === 0 ? "Bugün düğün günü" : "";
  }

  function row(left, title, detail) {
    var li = el("li");
    if (left) li.append(el("time", left));
    var box = el("div", title);
    if (detail) box.append(el("small", detail));
    li.append(box);
    return li;
  }

  function show(plan) {
    var root = $("plan");
    root.style.display = "grid";
    root.style.gap = "20px";
    var top = el("div", "", "ust");
    var name = el("h1", plan.title);
    name.style.fontSize = "24px";
    top.append(name, el("p", plan.subtitle));
    if (plan.date && countdown(plan.date)) top.append(el("p", countdown(plan.date), "gun"));
    root.append(top);
    (plan.sections || []).forEach(function (s) {
      var sec = el("section");
      var ul = el("ul");
      s.items.forEach(function (i) { ul.append(row(i.time, i.title, i.detail)); });
      sec.append(el("h2", s.title), ul);
      root.append(sec);
    });
    if ((plan.phones || []).length) {
      var sec = el("section");
      var ul = el("ul");
      plan.phones.forEach(function (p) {
        var li = row("", p.name);
        var a = el("a", "Ara");
        a.href = "tel:" + p.phone.replace(/[^0-9+]/g, "");
        a.setAttribute("aria-label", p.name + " firmasını ara");
        li.append(a);
        ul.append(li);
      });
      sec.append(el("h2", "Firmalarınız"), ul);
      root.append(sec);
    }
    root.append(el("p", "Son güncelleme: " + new Date(plan.savedAt).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }), "not"));
    root.hidden = false;
  }

  if (!bridge || !bridge.nativePromise) return;
  bridge.nativePromise("Preferences", "get", { key: "cevrimdisi-plan" }).then(function (r) {
    var plan = r && r.value ? JSON.parse(r.value) : null;
    if (plan && plan.v === 1 && plan.title && (plan.sections.length || plan.phones.length || plan.date)) show(plan);
  }).catch(function () {});
})();
