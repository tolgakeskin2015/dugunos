/** Sabah özetinin veri biçimi (daily_reports.data). */
export type ReportLine = { text: string; tone?: "good" | "bad" };
export type ReportTodo = { text: string; href: string };
export type ReportSection = { key: string; title: string; icon: string; href: string; lines: ReportLine[]; failed?: boolean };
export type DailyReport = {
  /** Anlatılan gün (YYYY-AA-GG) */
  covers: string;
  sections: ReportSection[];
  /** Yalnızca yöneticinin yapabileceği işler */
  todos: ReportTodo[];
};

/** E-posta ve bildirim metni */
export function reportText(r: DailyReport): string {
  const parts = r.sections.map((s) => `${s.title}\n${s.lines.map((l) => `• ${l.text}`).join("\n")}`);
  if (r.todos.length) parts.unshift(`Sizi bekleyenler\n${r.todos.map((t) => `• ${t.text}`).join("\n")}`);
  return parts.join("\n\n");
}
