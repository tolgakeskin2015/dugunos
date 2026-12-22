"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { DAY_LABELS } from "@/lib/social";

/** Haftalık paylaşım saatleri: satır ekle / sil. Form alanları slotDay[] ve slotTime[] olarak gider. */
export function SlotsEditor({ initial }: { initial: { day: number; time: string }[] }) {
  const [rows, setRows] = useState(initial.map((r, i) => ({ ...r, key: i })));
  const [next, setNext] = useState(initial.length);
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.key} className="flex items-center gap-2">
          <div className="min-w-0 flex-1"><Select name="slotDay" id={`slotDay-${r.key}`} aria-label="Gün" defaultValue={r.day}>{DAY_LABELS.map((d, i) => <option key={d} value={i + 1}>{d}</option>)}</Select></div>
          <div className="w-32 shrink-0"><Input name="slotTime" id={`slotTime-${r.key}`} aria-label="Saat" type="time" defaultValue={r.time} required /></div>
          <button type="button" aria-label="Saati sil" onClick={() => setRows(rows.filter((x) => x.key !== r.key))} className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></button>
        </div>
      ))}
      {rows.length === 0 && <p className="text-sm text-muted">Saat eklenmedi. Gönderileri tek tek tarih seçerek planlayabilirsiniz.</p>}
      <Button type="button" size="sm" variant="soft" onClick={() => { setRows([...rows, { day: 1, time: "20:30", key: next }]); setNext(next + 1); }}><Icon name="Plus" className="size-4" /> Saat ekle</Button>
    </div>
  );
}
