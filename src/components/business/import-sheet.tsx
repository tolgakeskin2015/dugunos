"use client";
import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { IMPORT_FIELDS, cleanImportRow, decodeText, guessMapping, parseDelimited, parseXlsx, type ImportKind, type ImportRow, type ImportRowResult } from "@/lib/import-sheet";
import { importRows } from "@/server/actions/program";

const MAX_ROWS = 2000;
const BATCH = 40;

/** Excel/CSV seç → sütunları kontrol et → önizle → aktar. Dosyanın kendisi sunucuya gönderilmez. */
export function ImportSheet({ kind }: { kind: ImportKind }) {
  const fields = IMPORT_FIELDS[kind];
  const [table, setTable] = useState<string[][] | null>(null);
  const [map, setMap] = useState<Record<string, number>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<number | null>(null);
  const [results, setResults] = useState<ImportRowResult[] | null>(null);

  function load(rows: string[][]) {
    setResults(null);
    if (rows.length < 2) return setError("Dosyada başlık satırı ve en az bir kayıt olmalı.");
    if (rows.length - 1 > MAX_ROWS) return setError(`Tek seferde en fazla ${MAX_ROWS} satır aktarabilirsiniz. Dosyayı bölüp yeniden deneyin.`);
    // Üstte firma adı gibi tek hücrelik satırlar varsa, en az iki alanın tanındığı ilk satır başlık sayılır
    const h = rows.slice(0, 10).findIndex((r) => Object.keys(guessMapping(kind, r)).length >= 2);
    const start = h < 0 ? 0 : h;
    const t = rows.slice(start);
    if (t.length < 2) return setError("Başlık satırının altında kayıt bulunamadı.");
    setError("");
    setTable(t);
    setMap(guessMapping(kind, t[0]));
  }

  async function pick(file: File | undefined) {
    if (!file) return;
    setTable(null);
    setResults(null);
    setError("");
    if (file.size > 10 * 1024 * 1024) return setError("Dosya 10 MB'den büyük olamaz.");
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      if (buf[0] === 0xd0 && buf[1] === 0xcf) return setError("Bu eski bir Excel dosyası (.xls). Excel'de \"Farklı kaydet\" ile .xlsx olarak kaydedip yeniden seçin.");
      load(buf[0] === 0x50 && buf[1] === 0x4b ? await parseXlsx(buf) : parseDelimited(decodeText(buf)));
    } catch {
      setError("Dosya okunamadı. Excel'de .xlsx veya .csv olarak kaydedip yeniden deneyin.");
    }
  }

  const width = table ? Math.max(...table.map((r) => r.length)) : 0;
  const body = table?.slice(1) ?? [];
  const toRow = (r: string[]): ImportRow => Object.fromEntries(Object.entries(map).map(([k, i]) => [k, (r[i] ?? "").slice(0, 3000)]));
  const missing = fields.filter((f) => f.required && !(f.key in map));
  const checked = missing.length ? [] : body.map((r) => cleanImportRow(kind, toRow(r)));
  const bad = checked.flatMap((c, i) => ("error" in c ? [{ line: i, message: c.error }] : []));
  const undated = checked.filter((c) => !("error" in c) && c.paid).length > 0 && !("paidOn" in map);

  async function run() {
    const all: ImportRowResult[] = [];
    setBusy(0);
    try {
      for (let i = 0; i < body.length; i += BATCH) {
        const r = await importRows({ kind, offset: i, rows: body.slice(i, i + BATCH).map(toRow) });
        if ("error" in r) {
          setError(r.error);
          break;
        }
        all.push(...r.results);
        setBusy(Math.min(body.length, i + BATCH));
      }
    } catch {
      setError("Bağlantı kesildi. Aynı dosyayı yeniden aktarabilirsiniz; eklenen kayıtlar ikinci kez eklenmez.");
    }
    setBusy(null);
    setResults(all);
  }

  if (results) {
    const n = (s: ImportRowResult["status"]) => results.filter((r) => r.status === s).length;
    const issues = results.filter((r) => r.status !== "added");
    return (
      <Card>
        <CardHeader title="Aktarım sonucu" icon="CheckCircle2" />
        <div className="space-y-4 px-5 pb-5 text-sm">
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800">{error}</p>}
          <p role="status" className="text-base"><strong>{n("added")} kayıt eklendi.</strong> {n("skipped") > 0 && `${n("skipped")} kayıt zaten vardı. `}{n("error") > 0 && `${n("error")} satır eklenemedi.`}</p>
          {issues.length > 0 && (
            <ul className="max-h-80 divide-y divide-line overflow-auto rounded-2xl ring-1 ring-line">
              {issues.map((r) => <li key={r.line} className="flex gap-3 px-4 py-2"><span className="w-16 shrink-0 text-muted">{r.line + 1}. kayıt</span><span className={r.status === "error" ? "text-red-700" : "text-muted"}>{r.message}</span></li>)}
            </ul>
          )}
          <button type="button" onClick={() => { setResults(null); setTable(null); setError(""); }} className={buttonClass("outline", "sm")}>Başka dosya aktar</button>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader title="1. Dosyanızı seçin" icon="FileUp" />
        <div className="space-y-3 px-5 pb-5 text-sm">
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-ivory px-4 py-8 text-center hover:border-brand/40 has-focus-visible:border-brand">
            <Icon name="Upload" className="size-7 text-brand" />
            <span className="font-semibold text-ink">Excel (.xlsx) veya CSV dosyası seç</span>
            <span className="text-muted">İlk satırda sütun adları olsun: ad soyad, telefon, tarih…</span>
            <input type="file" accept=".xlsx,.csv,.txt,.xls" className="sr-only" onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          <p className="text-muted">Hazır dosyanız yoksa <a href={`/isletme/disa-aktar/sablon-${kind === "customers" ? "musteriler" : "rezervasyonlar"}`} className="font-semibold text-brand hover:underline">boş şablonu indirip</a> doldurun.</p>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800">{error}</p>}
        </div>
      </Card>
      {table && (
        <Card>
          <CardHeader title="2. Sütunları kontrol edin" icon="Table" />
          <div className="space-y-5 px-5 pb-5 text-sm">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {fields.map((f) => (
                <label key={f.key} className="block">
                  <span className="mb-1 block font-medium text-ink">{f.label}{f.required && <span className="text-brand"> *</span>}</span>
                  <select
                    value={map[f.key] ?? ""}
                    onChange={(e) => setMap((m) => { const n = { ...m }; if (e.target.value === "") delete n[f.key]; else n[f.key] = Number(e.target.value); return n; })}
                    className="block w-full rounded-xl border border-line bg-white px-3 py-2 text-sm"
                  >
                    <option value="">Yok</option>
                    {Array.from({ length: width }, (_, i) => <option key={i} value={i}>{table[0][i] || `${i + 1}. sütun`}</option>)}
                  </select>
                </label>
              ))}
            </div>
            <div className="overflow-x-auto rounded-2xl ring-1 ring-line">
              <table className="w-full min-w-[640px] text-xs">
                <thead><tr className="border-b border-line text-left text-muted">{fields.filter((f) => f.key in map).map((f) => <th key={f.key} className="px-3 py-2 font-medium">{f.label}</th>)}</tr></thead>
                <tbody>
                  {body.slice(0, 5).map((r, i) => {
                    const c = checked[i];
                    return (
                      <tr key={i} className="border-b border-line/60">
                        {fields.filter((f) => f.key in map).map((f) => {
                          const v = r[map[f.key]] ?? "";
                          const shown = c && !("error" in c) && f.key === "date" && c.date ? c.date.split("-").reverse().join(".") : c && !("error" in c) && f.key === "start" && v ? c.start : c && !("error" in c) && f.key === "end" && v ? c.end : v;
                          return <td key={f.key} className="max-w-52 truncate px-3 py-2">{shown || "—"}</td>;
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {missing.length > 0 && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">Devam etmek için şu sütunu seçin: {missing.map((f) => f.label).join(", ")}</p>}
            {bad.length > 0 && (
              <details className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">
                <summary className="cursor-pointer font-semibold">{bad.length} satırda eksik veya anlaşılmayan bilgi var, bu satırlar aktarılmaz</summary>
                <ul className="mt-2 max-h-52 space-y-1 overflow-auto">{bad.slice(0, 100).map((x) => <li key={x.line}>{x.line + 1}. kayıt: {x.message}</li>)}</ul>
              </details>
            )}
            {undated && <p className="rounded-xl bg-powder-50 px-4 py-3">Ödeme tarihi sütunu seçilmedi. Alınan ödemeler kasaya bugünün tarihiyle yazılır.</p>}
            {kind === "reservations" && <p className="text-muted">Tarihi geçmiş işler &quot;Tamamlandı&quot;, ileri tarihliler &quot;Kesinleşti&quot; olarak eklenir. Saat yazılmamışsa 12:00–15:00 kabul edilir. Aynı saatte dolu olan işler eklenmez, sonuçta listelenir.</p>}
            <p className="text-xs text-muted">Müşterilerinizin kişisel verilerini KVKK kapsamında aktarma yetkiniz olduğundan emin olun. Dosyanız DüğünOS&apos;a yüklenmez; yalnızca seçtiğiniz sütunlar kaydedilir.</p>
            <button type="button" disabled={missing.length > 0 || busy !== null || bad.length === body.length} onClick={() => void run()} className={buttonClass("primary", "md", "w-full sm:w-auto")}>
              {busy !== null ? `Aktarılıyor… ${busy} / ${body.length}` : `${body.length - bad.length} kaydı aktar`}
            </button>
          </div>
        </Card>
      )}
    </>
  );
}
