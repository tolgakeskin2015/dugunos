"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function CopyButton({ text, label = "Metni kopyala" }: { text: string; label?: string }) {
  const [state, setState] = useState<"" | "ok" | "err">("");
  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("ok");
        } catch {
          setState("err");
        }
        setTimeout(() => setState(""), 2000);
      }}
    >
      <Icon name={state === "ok" ? "Check" : "Copy"} className="size-4" /> {state === "ok" ? "Kopyalandı" : state === "err" ? "Kopyalanamadı" : label}
    </Button>
  );
}
