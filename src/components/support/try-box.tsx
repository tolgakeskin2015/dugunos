"use client";
import { useState } from "react";
import { ActionForm, Field, FormAlert, Select, SubmitButton, Textarea, useFormResult } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import type { SupportLink } from "@/lib/support";
import { tryAssistant } from "@/server/actions/support-desk";

export function TryBox({ models, model }: { models: { key: string; label: string }[]; model: string }) {
  const [q, setQ] = useState("");
  return (
    <ActionForm action={tryAssistant} keepValues className="space-y-4 px-5 pb-5">
      <Field label="Soru" name="soru"><Textarea name="soru" rows={2} maxLength={800} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Örneğin: İşletmemi nasıl kaydederim?" /></Field>
      <Field label="Model" name="model"><Select name="model" id="deneme-model" defaultValue={model}>{models.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}</Select></Field>
      <SubmitButton pendingText="Yanıtlanıyor…">Dene</SubmitButton>
      <FormAlert />
      <Result />
    </ActionForm>
  );
}

const SOURCE: Record<string, string> = { ai: "Yapay zekâ yanıtı", kural: "Yapay zekâsız, hazır bilgi" };
function Result() {
  const d = useFormResult()?.data as { text: string; links: SupportLink[]; source: string; human: boolean; model: string; seconds: number; neurons: number; ai: boolean } | undefined;
  if (!d) return null;
  return (
    <div role="status" className="space-y-2 rounded-2xl bg-ivory p-4">
      <p className="text-[15px] leading-relaxed whitespace-pre-line">{d.text}</p>
      {d.links.length > 0 && <p className="text-[13px] text-muted">Düğmeler: {d.links.map((l) => l.label).join(", ")}</p>}
      <p className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
        <Badge tone={d.source === "ai" ? "brand" : "neutral"}>{SOURCE[d.source] ?? d.source}</Badge>
        {d.human && <Badge tone="warning">Ekibe aktarmayı önerir</Badge>}
        <span>{d.model} · {d.seconds.toLocaleString("tr-TR")} sn · {d.neurons} birim</span>
      </p>
      {!d.ai && <p className="text-[13px] text-muted">Bu ortamda yapay zekâ bağlantısı yok; canlı sitede çalışır.</p>}
    </div>
  );
}
