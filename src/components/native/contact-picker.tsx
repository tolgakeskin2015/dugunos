"use client";
import { useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/** Uygulamada rehberden misafir seçme. Telefonun kendi kişi ekranı açılır; yalnızca seçilen kişiler listeye yazılır. */
export function ContactPicker({ target }: { target: string }) {
  const [note, setNote] = useState("");
  const pick = async () => {
    setNote("");
    try {
      const { Dugun } = await import("./plugins");
      const { contacts } = await Dugun.pickContacts();
      const area = document.querySelector<HTMLTextAreaElement>(`textarea[name="${target}"]`);
      if (!contacts.length || !area) return;
      const lines = contacts.map((c) => [c.name.replace(/[,;\t\n]+/g, " ").trim(), c.phone?.replace(/[^0-9+()\s-]/g, "").trim()].filter(Boolean).join(", "));
      area.value = [area.value.trim(), ...lines].filter(Boolean).join("\n");
      setNote(`${contacts.length} kişi eklendi. Kişi sayılarını yazıp “Hepsini ekle”ye dokunun.`);
    } catch {
      setNote("Kişiler açılamadı. İsimleri elle yazabilirsiniz.");
    }
  };
  return (
    <div className="app-only space-y-1">
      <button type="button" onClick={pick} className={buttonClass("outline", "sm")}><Icon name="UserPlus" className="size-4" /> Telefon rehberinden seç</button>
      {note && <p role="status" className="text-xs text-muted">{note}</p>}
    </div>
  );
}
