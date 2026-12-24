"use client";
import { useFormResult } from "@/components/ui/form";
import { InviteShare } from "./invite-share";

/** Davet formunun sonucu: davetiye hazır olur olmaz görseli ve paylaşım düğmelerini formun içinde gösterir. */
export function InviteResult({ kind }: { kind: "vendor" | "customer" }) {
  const d = useFormResult()?.data as Record<"code" | "name" | "phone" | "url" | "text", string> | undefined;
  if (!d?.code) return null;
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-powder-50 p-4 ring-1 ring-powder">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={d.code} src={`${kind === "customer" ? "/hosgeldin" : "/d"}/${d.code}/gorsel?boyut=kare`} alt={`${d.name} için davetiye`} width={128} height={128} className="size-32 rounded-xl bg-white object-cover" />
      <div className="min-w-56 flex-1 space-y-2">
        <p className="text-sm font-semibold text-plum">{d.name} için davetiyeyi gönderin</p>
        <InviteShare compact kind={kind} code={d.code} businessName={d.name} phone={d.phone || null} message={d.text} url={d.url} />
      </div>
    </div>
  );
}
