"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const controlBase =
  "w-full rounded-[var(--r-md)] border border-line-strong bg-paper px-4 text-body-sm text-ink placeholder:text-muted-soft transition-[border-color,box-shadow,background-color] duration-[var(--dur-2)] ease-[var(--ease-out)] focus:border-ink focus:outline-none focus:ring-[3px] focus:ring-strawberry/25";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  optional,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-baseline gap-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted"
      >
        <span>{label}</span>
        {optional && (
          <span className="text-[0.5625rem] tracking-[0.1em] text-muted-soft">Optional</span>
        )}
      </label>
      {children}
      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-[0.75rem] leading-relaxed text-strawberry-ink"
        >
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${htmlFor}-hint`} className="text-[0.75rem] leading-relaxed text-muted-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function Input({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"input">) {
  return <input className={cn(controlBase, "h-12", className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"textarea">) {
  return <textarea className={cn(controlBase, "min-h-28 py-3", className)} {...props} />;
}

export function Select({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"select">) {
  return (
    <select className={cn(controlBase, "h-12 appearance-none pr-10", className)} {...props}>
      {children}
    </select>
  );
}
