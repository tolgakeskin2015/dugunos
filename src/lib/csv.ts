/** Excel'in hücreyi formül sanmasını engeller (CSV enjeksiyonu). */
export const csvCell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

/** Türkçe Excel ; ayırıcı ve UTF-8 BOM bekler. */
export function csvResponse(rows: unknown[][], filename: string) {
  const body = "\uFEFF" + rows.map((r) => r.map(csvCell).join(";")).join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${filename}"`, "Cache-Control": "private, no-store" } });
}
