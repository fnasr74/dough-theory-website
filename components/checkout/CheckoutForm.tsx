"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/cart";
import { products } from "@/lib/products";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/site";
import {
  EMPTY_ORDER,
  buildOrderMessage,
  buildWhatsAppUrl,
  validateOrder,
  type OrderDetails,
  type OrderErrors,
} from "@/lib/checkout";

const productBySlug = new Map(products.map((product) => [product.slug, product]));

const fieldId: Record<keyof OrderDetails, string> = {
  fullName: "checkout-name",
  phone: "checkout-phone",
  address: "checkout-address",
  notes: "checkout-notes",
};

export function CheckoutForm() {
  const { lines, subtotal, count } = useCart();
  const [details, setDetails] = useState<OrderDetails>(EMPTY_ORDER);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);

  const delivery =
    lines.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const awayFromFree = FREE_DELIVERY_THRESHOLD - subtotal;

  const update = (key: keyof OrderDetails, value: string) => {
    setDetails((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateOrder(details);
    setErrors(nextErrors);

    const firstError = (Object.keys(fieldId) as (keyof OrderDetails)[]).find(
      (key) => nextErrors[key],
    );

    if (firstError) {
      const field = document.getElementById(fieldId[firstError]);
      field?.focus();
      field?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const message = buildOrderMessage(details, lines, { subtotal, delivery, total });
    const url = buildWhatsAppUrl(message);
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    setBlocked(!opened);
    setWhatsappHref(url);
  };

  /* — Success ---------------------------------------------------------- */
  if (whatsappHref) {
    return (
      <Section tone="cream">
        <Container size="narrow">
          <div className="rounded-[var(--r-2xl)] border border-line bg-paper p-8 shadow-[var(--sh-card)] sm:p-10">
            <span className="flex size-12 items-center justify-center rounded-full bg-pistachio-soft text-[#4c5c33]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <path
                  d="M2 9.5l4.4 4.4L16 3.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <h1 className="mt-6 font-display text-h2 leading-[1.05]">
              Your order is ready.
            </h1>
            <p className="mt-4 max-w-[46ch] text-body leading-relaxed text-muted">
              We&apos;ve opened WhatsApp with everything filled in — just press send
              and we&apos;ll confirm your box and delivery time.
            </p>

            {blocked && (
              <p
                role="alert"
                className="mt-4 rounded-[var(--r-md)] border border-strawberry/40 bg-strawberry-soft px-4 py-3 text-body-sm text-strawberry-ink"
              >
                Your browser blocked the new tab. Use the button below to open
                WhatsApp.
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--r-pill)] bg-ink px-7 font-medium text-cream transition-[transform,background-color] duration-[var(--dur-2)] hover:-translate-y-0.5 hover:bg-chocolate"
              >
                Open WhatsApp again →
              </a>
              <Button href="/" variant="ghost">
                Back to the shop
              </Button>
            </div>

            <dl className="mt-9 space-y-2 border-t border-line pt-6 text-body-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Items</dt>
                <dd className="font-mono">{count}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-mono">{formatPrice(subtotal)} EGP</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-mono">
                  {delivery === 0 ? "Free" : `${formatPrice(delivery)} EGP`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-medium">
                <dt>Total</dt>
                <dd className="font-mono">{formatPrice(total)} EGP</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section>
    );
  }

  /* — Empty basket ----------------------------------------------------- */
  if (lines.length === 0) {
    return (
      <Section tone="cream">
        <Container size="narrow">
          <div className="rounded-[var(--r-2xl)] border border-dashed border-line-strong p-10 text-center">
            <p className="font-display text-h3">Your box is empty.</p>
            <p className="mx-auto mt-3 max-w-[36ch] text-body text-muted">
              Add a few donuts to the box and come back — checkout takes under a
              minute.
            </p>
            <Button href="/#featured" className="mt-6">
              Shop the counter
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  /* — Form ------------------------------------------------------------- */
  return (
    <Section tone="cream">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <form onSubmit={handleSubmit} noValidate className="min-w-0">
            <div className="rounded-[var(--r-2xl)] border border-line bg-paper p-6 shadow-[var(--sh-sm)] sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-h3">Your details</h2>
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted-soft">
                  Step 1 of 1
                </span>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <Field label="Full name" htmlFor={fieldId.fullName} error={errors.fullName}>
                  <Input
                    id={fieldId.fullName}
                    name="name"
                    autoComplete="name"
                    placeholder="Faris Ahmed Nasr"
                    value={details.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? `${fieldId.fullName}-error` : undefined}
                  />
                </Field>

                <Field
                  label="Phone number"
                  htmlFor={fieldId.phone}
                  error={errors.phone}
                  hint="We'll call this number if the driver can't reach you."
                >
                  <Input
                    id={fieldId.phone}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="010 1234 5678"
                    value={details.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? `${fieldId.phone}-error` : `${fieldId.phone}-hint`
                    }
                  />
                </Field>

                <Field
                  label="Delivery address"
                  htmlFor={fieldId.address}
                  error={errors.address}
                  className="sm:col-span-2"
                  hint="Building, street, area and any landmark that helps."
                >
                  <Textarea
                    id={fieldId.address}
                    name="address"
                    autoComplete="street-address"
                    rows={3}
                    placeholder="12 Brazil St., Zamalek — 3rd floor, next to the pharmacy"
                    value={details.address}
                    onChange={(e) => update("address", e.target.value)}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={
                      errors.address ? `${fieldId.address}-error` : `${fieldId.address}-hint`
                    }
                  />
                </Field>

                <Field
                  label="Order notes"
                  htmlFor={fieldId.notes}
                  error={errors.notes}
                  optional
                  className="sm:col-span-2"
                  hint="Allergies, a gift note, a delivery window — anything useful."
                >
                  <Textarea
                    id={fieldId.notes}
                    name="notes"
                    rows={3}
                    maxLength={300}
                    placeholder="Please deliver after 6pm."
                    value={details.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={
                      errors.notes ? `${fieldId.notes}-error` : `${fieldId.notes}-hint`
                    }
                  />
                  <span className="mt-1 self-end font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted-soft">
                    {details.notes.length}/300
                  </span>
                </Field>
              </div>

              <button
                type="submit"
                className="mt-8 flex h-[3.375rem] w-full items-center justify-center gap-2 rounded-[var(--r-pill)] bg-ink font-medium text-cream transition-[transform,background-color,box-shadow] duration-[var(--dur-2)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-chocolate hover:shadow-[var(--sh-lift)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-strawberry"
              >
                Confirm order on WhatsApp
                <span aria-hidden>→</span>
              </button>

              <p className="mt-3 text-center font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted-soft">
                No online payment · Cash or card on delivery
              </p>
            </div>
          </form>

          <aside className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <div className="rounded-[var(--r-2xl)] border border-line bg-sand/50 p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-h4">Your box</h2>
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted">
                  {count} {count === 1 ? "donut" : "donuts"}
                </span>
              </div>

              <ul className="mt-5 divide-y divide-line/70">
                {lines.map((line) => {
                  const product = productBySlug.get(line.slug);
                  if (!product) return null;
                  return (
                    <li key={line.slug} className="flex items-center gap-3 py-3">
                      <span className="relative size-11 shrink-0 overflow-hidden rounded-[var(--r-sm)] bg-sand">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-body-sm font-medium leading-tight">
                          {product.name}
                        </span>
                        <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-muted">
                          {line.quantity} × {product.price} EGP
                        </span>
                      </span>
                      <span className="font-mono text-[0.75rem] tabular-nums">
                        {formatPrice(product.price * line.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-4 space-y-2 border-t border-line pt-4 text-body-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="font-mono tabular-nums">{formatPrice(subtotal)} EGP</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Delivery</dt>
                  <dd className="font-mono tabular-nums">
                    {delivery === 0 ? "Free" : `${formatPrice(delivery)} EGP`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3">
                  <dt className="font-medium">Total</dt>
                  <dd className="font-mono text-[1rem] tabular-nums">
                    {formatPrice(total)} EGP
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[0.75rem] leading-relaxed text-muted">
                {awayFromFree > 0 ? (
                  <>
                    Add {formatPrice(awayFromFree)} EGP more for free delivery.
                  </>
                ) : (
                  <>Free delivery applied.</>
                )}
              </p>

              <Link
                href="/#featured"
                className="dt-link mt-4 inline-block font-mono text-[0.5rem] uppercase tracking-[0.16em] text-muted hover:text-ink"
              >
                Edit box on the menu
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
