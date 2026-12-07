"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/cart/CartProvider";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/cart";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/site";

const suggestions = products.filter((p) => p.featured && p.available).slice(0, 2);

const productBySlug = new Map(products.map((product) => [product.slug, product]));

function Stepper({
  quantity,
  onIncrement,
  onDecrement,
  label,
}: {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1 rounded-[var(--r-pill)] border border-line-strong p-0.5">
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Decrease quantity of ${label}`}
        className="flex size-7 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <path d="M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </button>
      <span
        aria-live="polite"
        className="min-w-6 text-center font-mono text-[0.75rem] tabular-nums"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Increase quantity of ${label}`}
        className="flex size-7 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <path
            d="M1 5h8M5 1v8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}

export function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lines, count, subtotal, increment, decrement, removeItem, clear } = useCart();
  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      // Keep keyboard focus inside the open panel.
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);

    panel?.querySelector<HTMLButtonElement>("[data-autofocus]")?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open, onClose]);

  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD || lines.length === 0 ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const awayFromFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;

  return (
    <div
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-[var(--dur-3)] ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your box"
        tabIndex={-1}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[27rem] flex-col bg-cream shadow-[var(--sh-lift)] transition-transform duration-[var(--dur-3)] ease-[var(--ease-out)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
              Your box
            </p>
            <p className="mt-1 font-display text-h4">
              {count} {count === 1 ? "donut" : "donuts"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {lines.length > 0 && (
              <button
                type="button"
                onClick={clear}
                className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              aria-label="Close cart"
              className="flex size-9 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-sand"
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
                <path
                  d="M1 1l11 11M12 1L1 12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>

        {lines.length === 0 ? (
          <>
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <span className="flex size-16 items-center justify-center rounded-full border border-dashed border-line-strong text-muted">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
              <p className="font-display text-h4">Nothing in here yet.</p>
              <p className="max-w-[28ch] text-body-sm leading-relaxed text-muted">
                Boxes are built fresh each morning. Start with the signature six.
              </p>
              <Button href="/#featured" onClick={onClose} className="mt-2">
                Shop the counter
              </Button>
            </div>

            <div className="border-t border-line px-6 py-5">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                Start here
              </p>
              <ul className="mt-4 space-y-3">
                {suggestions.map((product) => (
                  <li key={product.slug} className="flex items-center gap-3">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-[var(--r-sm)] bg-sand">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body-sm font-medium leading-tight">
                        {product.name}
                      </span>
                      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                        {product.price} EGP
                      </span>
                    </span>
                    <AddToCartButton slug={product.slug} name={product.name} />
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {lines.map((line) => {
                const product = productBySlug.get(line.slug);
                if (!product) return null;
                const lineTotal = product.price * line.quantity;

                return (
                  <li key={line.slug} className="flex gap-4 py-5">
                    <span className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-[var(--r-md)] bg-sand">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </span>

                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-body-sm font-medium leading-tight">
                          {product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(line.slug)}
                          aria-label={`Remove ${product.name} from cart`}
                          className="shrink-0 text-muted-soft transition-colors hover:text-strawberry-ink"
                        >
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
                            <path
                              d="M1 1l9 9M10 1l-9 9"
                              stroke="currentColor"
                              strokeWidth="1.3"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </div>

                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                        {product.price} EGP each
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-3">
                        <Stepper
                          label={product.name}
                          quantity={line.quantity}
                          onIncrement={() => increment(line.slug)}
                          onDecrement={() => decrement(line.slug)}
                        />
                        <span className="font-mono text-[0.8125rem] tabular-nums">
                          {formatPrice(lineTotal)}
                          <span className="ml-1 text-[0.5rem] uppercase tracking-[0.14em] text-muted">
                            EGP
                          </span>
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-line px-6 py-5">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                {awayFromFreeDelivery > 0
                  ? `${formatPrice(awayFromFreeDelivery)} EGP away from free delivery`
                  : "Free delivery applied"}
              </p>

              <dl className="mt-4 space-y-2 text-body-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="font-mono tabular-nums">{formatPrice(subtotal)} EGP</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Delivery</dt>
                  <dd className="font-mono tabular-nums">
                    {delivery === 0 ? "Free" : `${formatPrice(delivery)} EGP`}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-2.5">
                  <dt className="font-medium">Total</dt>
                  <dd className="font-mono text-[0.9375rem] tabular-nums">
                    {formatPrice(total)} EGP
                  </dd>
                </div>
              </dl>

              <Button href="/checkout" onClick={onClose} className="mt-5 h-12 w-full">
                Checkout
                <span aria-hidden>→</span>
              </Button>
              <p className="mt-2 text-center font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted-soft">
                Payment on delivery · Cairo only
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
