import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  children: ReactNode;
  size?: "default" | "wide" | "narrow";
  className?: string;
};

const widths = {
  narrow: "max-w-3xl",
  default: "max-w-[var(--container)]",
  wide: "max-w-[92rem]",
};

export function Container({ children, size = "default", className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[var(--gutter)]",
        widths[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
