import { FieldError } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { CRITERIA_KEYS, REVIEW_CRITERIA_LABELS, type summarizeReviews } from "@/lib/reviews";

export function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-warning" aria-label={`5 üzerinden ${value}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="Star" className={`${className} ${i <= Math.round(value) ? "fill-current" : "text-stone-300"}`} />
      ))}
    </span>
  );
}

/** Yıldız seçimi (JS gerektirmez). */
export function StarInput({ name, label, defaultValue }: { name: string; label: string; defaultValue?: number }) {
  return (
    <fieldset className="space-y-1">
      <legend className="text-sm font-medium text-ink">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <label key={i} className="cursor-pointer rounded-full px-3 py-1 text-sm ring-1 ring-line has-checked:bg-brand has-checked:text-white has-checked:ring-brand">
            <input type="radio" name={name} value={i} defaultChecked={defaultValue === i} className="sr-only" required />
            {i} ★
          </label>
        ))}
      </div>
      <FieldError name={name} />
    </fieldset>
  );
}

type Summary = NonNullable<ReturnType<typeof summarizeReviews>>;

export function ReviewSummary({ s }: { s: Summary }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-[200px_minmax(0,1fr)]">
      <div className="text-center sm:text-left">
        <p className="font-display text-5xl font-semibold text-plum">{s.average.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}</p>
        <div className="mt-1"><Stars value={s.average} className="size-5" /></div>
        <p className="mt-1 text-sm text-muted">{s.count} doğrulanmış değerlendirme</p>
        {s.recommendPct !== null && <p className="mt-1 text-sm font-medium text-success">Çiftlerin %{s.recommendPct}&apos;i tavsiye ediyor</p>}
      </div>
      <dl className="grid grid-cols-1 gap-2 text-sm">
        {CRITERIA_KEYS.map((k) =>
          s.criteria[k] === null ? null : (
            <div key={k} className="flex items-center gap-3">
              <dt className="w-44 shrink-0 text-muted">{REVIEW_CRITERIA_LABELS[k]}</dt>
              <dd className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100"><div className="h-full rounded-full bg-brand" style={{ width: `${(s.criteria[k]! / 5) * 100}%` }} /></dd>
              <dd className="w-8 text-right font-medium">{s.criteria[k]!.toLocaleString("tr-TR")}</dd>
            </div>
          ),
        )}
      </dl>
    </div>
  );
}

export type ReviewView = {
  id: string;
  rating: number;
  title: string | null;
  body: string | null;
  criteria: Partial<Record<string, number>> | null;
  recommend: boolean | null;
  author: string;
  serviceTitle?: string | null;
  serviceDate?: Date | null;
  publishedAt: Date | null;
  createdAt: Date;
  businessReply: string | null;
  businessRepliedAt: Date | null;
};

export function ReviewItem({ r, businessName, children }: { r: ReviewView; businessName?: string; children?: React.ReactNode }) {
  return (
    <article className="space-y-2 py-4 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <Stars value={r.rating} />
        {r.title && <h3 className="font-semibold text-ink">{r.title}</h3>}
        <Badge tone="success" className="gap-1"><Icon name="ShieldCheck" className="size-3.5" />Doğrulanmış hizmet</Badge>
      </div>
      <p className="text-xs text-muted">
        {r.author} · {formatDate(r.publishedAt ?? r.createdAt)}
        {r.serviceDate && <> · Hizmet tarihi {formatDate(r.serviceDate)}</>}
        {r.recommend !== null && <> · {r.recommend ? "Tavsiye ediyor" : "Tavsiye etmiyor"}</>}
      </p>
      {r.body && <p className="whitespace-pre-line leading-6 text-ink/85">{r.body}</p>}
      {r.criteria && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          {CRITERIA_KEYS.filter((k) => r.criteria?.[k]).map((k) => <li key={k}>{REVIEW_CRITERIA_LABELS[k]}: <strong className="text-ink">{r.criteria![k]}/5</strong></li>)}
        </ul>
      )}
      {r.businessReply && (
        <div className="rounded-xl bg-powder-50 p-3">
          <p className="text-xs font-semibold text-plum">{businessName ? `${businessName} yanıtı` : "İşletmenin yanıtı"}{r.businessRepliedAt && <span className="font-normal text-muted"> · {formatDate(r.businessRepliedAt)}</span>}</p>
          <p className="mt-1 whitespace-pre-line text-ink/80">{r.businessReply}</p>
        </div>
      )}
      {children}
    </article>
  );
}
