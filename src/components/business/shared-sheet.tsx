import { formatDate } from "@/lib/dates";
import { sheetRows, sheetText, type JobSheet } from "@/lib/job-sheets";

const cell = (v: string | undefined, type?: string) => (v && type === "date" ? formatDate(v) : v);

/** Föyün çifte açık alanları. Fiyat, tedarikçi ve kişisel tarih sütunları (internal) hiçbir zaman yazılmaz. */
export function SharedSheet({ sheet, data, empty }: { sheet: JobSheet; data: Record<string, unknown>; empty: string }) {
  const fields = sheet.sections.flatMap((x) => x.fields).filter((f) => f.share && !f.internal && (f.type === "rows" ? sheetRows(data, f.key).length : sheetText(data, f.key)));
  if (!fields.length) return <p className="text-sm text-muted">{empty}</p>;
  return (
    <div className="space-y-6">
      {fields.map((f) => (
        <section key={f.key} className="break-inside-avoid">
          <h2 className="font-display text-base font-semibold text-plum">{f.label}</h2>
          {f.type === "rows" ? (
            <ul className="mt-2 divide-y divide-line">
              {sheetRows(data, f.key).map((r, i) => {
                const cols = f.columns!.filter((c) => !c.internal && r[c.key]);
                const main = cols.find((c) => c.wide) ?? cols[0];
                return main ? (
                  <li key={i} className="py-2.5 text-sm">
                    <span className="block font-semibold text-ink">{cell(r[main.key], main.type)}</span>
                    {cols.length > 1 && <span className="mt-0.5 flex flex-wrap gap-x-4 gap-y-0.5 text-muted">{cols.filter((c) => c !== main).map((c) => <span key={c.key}>{c.label}: <span className="text-ink">{cell(r[c.key], c.type)}</span></span>)}</span>}
                  </li>
                ) : null;
              })}
            </ul>
          ) : (
            <p className="mt-1 text-sm break-words whitespace-pre-line text-ink">{sheetText(data, f.key)}</p>
          )}
        </section>
      ))}
    </div>
  );
}
