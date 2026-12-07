import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Fades + lifts children into view once.
 *
 * The animation is pure CSS (a scroll-driven animation), so this stays a
 * server component: no hydration, no IntersectionObserver per element.
 * Browsers without `animation-timeline` paint the content immediately.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return <Tag className={cn("dt-reveal", className)}>{children}</Tag>;
}
