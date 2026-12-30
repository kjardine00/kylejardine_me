"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const storageKey = "signoff-line";
const picks = new Map<string, string>();

function pickLine(pathname: string, lines: string[]) {
  const existing = picks.get(pathname);
  if (existing) return existing;

  const previous = window.sessionStorage.getItem(storageKey);
  const pool = lines.filter((item) => item !== previous);
  const choices = pool.length > 0 ? pool : lines;
  const next = choices[Math.floor(Math.random() * choices.length)] ?? lines[0] ?? "";
  picks.set(pathname, next);
  window.sessionStorage.setItem(storageKey, next);
  return next;
}

export function SignOff({ lines }: { lines: string[] }) {
  const pathname = usePathname();
  const fallback = lines[0] ?? "";
  const line = useSyncExternalStore(
    () => () => {},
    () => pickLine(pathname, lines),
    () => fallback,
  );

  return (
    <p className="min-h-16 max-w-md text-[0.8125rem] leading-relaxed tracking-[0.14em] text-quiet">
      Cave adsum. Beware, I am here, {line}
    </p>
  );
}
