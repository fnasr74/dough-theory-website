import { cn } from "@/lib/cn";

export function Price({
  value,
  currency = "EGP",
  className,
}: {
  value: number;
  currency?: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5", className)}>
      <span className="font-mono text-[0.9375rem] tabular-nums tracking-tight text-ink">
        {value}
      </span>
      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-muted">
        {currency}
      </span>
    </span>
  );
}
