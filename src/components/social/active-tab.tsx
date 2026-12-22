"use client";
import { useEffect, useRef } from "react";

/** Telefonda yatay kayan sekme çubuğunda seçili sekmeyi görünür alana getirir. */
export function ActiveTabIntoView() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const nav = ref.current?.previousElementSibling;
    const tab = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (nav && tab) nav.scrollLeft = tab.offsetLeft - (nav.clientWidth - tab.clientWidth) / 2;
  });
  return <span ref={ref} hidden />;
}
