import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  children: ReactNode;
  tone?: "cream" | "paper" | "sand" | "ink" | "strawberry";
  space?: "default" | "tight" | "loose" | "none";
  className?: string;
  id?: string;
};

const tones = {
  cream: "bg-cream text-ink",
  paper: "bg-paper text-ink",
  sand: "bg-sand text-ink",
  ink: "bg-ink text-cream dt-grain",
  strawberry: "bg-strawberry-soft text-ink",
};

const spaces = {
  none: "",
  tight: "py-[clamp(2.5rem,5vw,4rem)]",
  default: "py-[var(--section-y)]",
  loose: "py-[clamp(6rem,12vw,11rem)]",
};

export function Section({
  children,
  tone = "cream",
  space = "default",
  className,
  id,
}: SectionProps) {
  return (
    <section id={id} className={cn(tones[tone], spaces[space], className)}>
      {children}
    </section>
  );
}
