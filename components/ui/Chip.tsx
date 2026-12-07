"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Chip({
  children,
  selected = false,
  onClick,
  className,
}: {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "inline-flex h-9 items-center rounded-[var(--r-pill)] border px-4 font-mono text-[0.6875rem] uppercase tracking-[0.12em] transition-[background-color,color,border-color] duration-[var(--dur-2)] ease-[var(--ease-out)]",
        selected
          ? "border-ink bg-ink text-cream"
          : "border-line-strong bg-transparent text-ink hover:border-ink hover:bg-paper",
        className,
      )}
    >
      {children}
    </button>
  );
}
