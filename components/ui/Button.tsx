import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps | "href"> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-[var(--r-pill)] font-body font-medium tracking-tight whitespace-nowrap transition-[transform,background-color,color,border-color,box-shadow] duration-[var(--dur-2)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-strawberry disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-cream hover:bg-chocolate hover:-translate-y-0.5 hover:shadow-[var(--sh-lift)]",
  accent:
    "bg-strawberry text-ink hover:bg-[#dd6880] hover:-translate-y-0.5 hover:shadow-[var(--sh-lift)]",
  outline:
    "border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-cream hover:-translate-y-0.5",
  ghost: "text-ink hover:bg-sand active:translate-y-px",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-body-sm",
  md: "h-11 px-6 text-body-sm",
  lg: "h-[3.375rem] px-8 text-body",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in rest && typeof rest.href === "string") {
    const linkRest = rest as ButtonAsLink;
    return (
      <Link href={linkRest.href} onClick={linkRest.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof BaseProps>;

  return (
    <button {...buttonRest} className={classes}>
      {children}
    </button>
  );
}