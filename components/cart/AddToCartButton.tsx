"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/cn";

export function AddToCartButton({
  slug,
  name,
  available = true,
  variant = "icon",
  tone = "light",
  className,
}: {
  slug: string;
  name: string;
  available?: boolean;
  variant?: "icon" | "pill";
  tone?: "light" | "dark";
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleClick = () => {
    addItem(slug);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={!available}
        aria-label={available ? `Add ${name} to cart` : `${name} is sold out`}
        className={cn(
          "inline-flex h-10 items-center justify-center gap-2 rounded-[var(--r-pill)] px-5 font-body text-body-sm font-medium transition-[background-color,color,transform] duration-[var(--dur-2)] ease-[var(--ease-out)]",
          available
            ? added
              ? "bg-ink text-cream"
              : "bg-cream text-ink hover:bg-ink hover:text-cream"
            : "cursor-not-allowed border border-line-strong text-muted-soft",
          className,
        )}
      >
        {added ? "Added to box ✓" : available ? "Add to box" : "Sold out"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!available}
      aria-label={available ? `Add ${name} to cart` : `${name} is sold out`}
      title={available ? `Add ${name} to cart` : "Sold out today"}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full border transition-[background-color,color,border-color,transform] duration-[var(--dur-2)] ease-[var(--ease-out)]",
        !available
          ? tone === "dark"
            ? "cursor-not-allowed border-cream/15 text-cream/30"
            : "cursor-not-allowed border-line text-muted-soft"
          : added
            ? "border-ink bg-ink text-cream"
            : tone === "dark"
              ? "border-cream/25 text-cream/80 hover:-translate-y-px hover:bg-cream hover:text-ink"
              : "border-line-strong text-ink hover:-translate-y-px hover:bg-ink hover:text-cream",
        className,
      )}
    >
      {added ? (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
          <path
            d="M1.5 7l3.4 3.4L11.5 3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
          <path
            d="M1 6.5h11M6.5 1v11"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}
