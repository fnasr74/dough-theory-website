import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small mono label that sits above headings — a recurring brand signature. */
export function Eyebrow({
  children,
  className,
  tone = "muted",
  withRule = true,
}: {
  children: ReactNode;
  className?: string;
  /** `cream` for dark surfaces — never override the colour with `className`. */
  tone?: "muted" | "cream";
  withRule?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-eyebrow uppercase tracking-[0.16em]",
        tone === "cream" ? "text-cream/60" : "text-muted",
        className,
      )}
    >
      {withRule && <span aria-hidden className="h-px w-6 bg-current opacity-50" />}
      <span>{children}</span>
    </p>
  );
}
