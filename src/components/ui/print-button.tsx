"use client";
import { buttonClass } from "./button";

export function PrintButton({ label = "Yazdır / PDF olarak kaydet" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`${buttonClass("primary", "sm")} print:hidden`}>
      {label}
    </button>
  );
}
