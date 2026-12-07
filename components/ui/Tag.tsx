import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "ink" | "cream" | "strawberry" | "pistachio" | "butter" | "outline";

const tones: Record<Tone, string> = {
  ink: "bg-ink text-cream",
  cream: "bg-paper text-ink",
  strawberry: "bg-strawberry-soft text-strawberry-ink",
  pistachio: "bg-pistachio-soft text-[#4c5c33]",
  butter: "bg-butter-soft text-[#7a5a12]",
  outline: "border border-line-strong text-ink",
};

export function Tag({
  children,
  tone = "cream",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--r-pill)] px-2.5 py-1 font-mono text-[0.625rem] uppercase leading-none tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
