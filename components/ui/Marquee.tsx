import { cn } from "@/lib/cn";

/** Slow, seamless horizontal ticker. One per page, maximum. */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const loop = [...items, ...items];

  return (
    <div className={cn("relative flex overflow-hidden py-4", className)}>
      <div className="dt-marquee" aria-hidden>
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[0.6875rem] uppercase tracking-[0.18em]"
          >
            <span>{item}</span>
            <span className="text-strawberry">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}
