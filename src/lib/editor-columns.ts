import type { JobColumn } from "@/lib/job-sheets";

export type EditorColumn = { key: string; label: string; type?: "text" | "time" | "date" | "select"; options?: string[]; placeholder?: string; wide?: boolean };

/** Föy sütunlarını düzenleyiciye uyarlar: personel sütunu, firmanın personel kartı varsa listeden seçilir. */
export function editorColumns(columns: JobColumn[], staff: string[], rows: Record<string, string>[]): EditorColumn[] {
  return columns.map((c) => {
    if (c.type === "staff" && staff.length) return { ...c, type: "select", options: [...new Set(["", ...staff, ...rows.map((r) => r[c.key] ?? "")])] };
    if (c.type === "select" || c.type === "time" || c.type === "date") return { ...c, type: c.type };
    return { ...c, type: "text" };
  });
}
