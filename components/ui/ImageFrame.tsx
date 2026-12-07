import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const ratios = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[16/9]",
};

type Ratio = keyof typeof ratios;

export function ImageFrame({
  children,
  ratio = "square",
  radius = "lg",
  overlay = false,
  className,
}: {
  children: ReactNode;
  ratio?: Ratio;
  radius?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "none";
  overlay?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-sand",
        ratios[ratio],
        radius !== "none" && `rounded-[var(--r-${radius})]`,
        overlay && "dt-grain",
        className,
      )}
    >
      {children}
    </div>
  );
}
