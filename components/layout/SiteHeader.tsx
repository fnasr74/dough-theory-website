"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";

const links = [
  { label: "Menu", href: "/#featured" },
  { label: "Our craft", href: "/#story" },
  { label: "Best sellers", href: "/#bestsellers" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Visit", href: "/#newsletter" },
];

export function SiteHeader() {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The cart always wins: the menu can never stay open behind the drawer.
  const menuVisible = menuOpen && !cartOpen;

  // One place locks page scroll for every overlay.
  useEffect(() => {
    if (!menuVisible && !cartOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuVisible, cartOpen]);

  const closeCart = useCallback(() => setCartOpen(false), []);

  return (
    <>
      <div className="bg-ink text-cream">
        <Container className="flex h-9 items-center justify-center gap-3 text-center">
          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cream/70">
            Baked at 8am daily
            <span className="mx-2 text-strawberry">✳</span>
            Free delivery over EGP 600
            <span className="mx-2 hidden text-strawberry sm:inline">✳</span>
            <span className="hidden sm:inline">Zamalek · Sheikh Zayed</span>
          </p>
        </Container>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-cream transition-[border-color,box-shadow] duration-[var(--dur-2)] sm:bg-cream/85 sm:backdrop-blur-md ${
          scrolled ? "border-line shadow-[var(--sh-xs)]" : "border-transparent"
        }`}
      >
        <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link
            href="/"
            className="font-display text-[1.125rem] leading-none tracking-[-0.02em]"
          >
            DOUGH THEORY
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="dt-link text-body-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart — ${count} ${count === 1 ? "item" : "items"}`}
              className="relative flex size-10 items-center justify-center rounded-full border border-line-strong transition-colors duration-[var(--dur-2)] hover:bg-sand"
            >
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 6h12l-1.2 10.2a1 1 0 0 1-1 .8H6.2a1 1 0 0 1-1-.8L4 6Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path
                  d="M7.5 6V4.8a2.5 2.5 0 0 1 5 0V6"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
              <span
                className={`absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full font-mono text-[0.5rem] transition-colors ${
                  count > 0 ? "bg-strawberry text-ink" : "bg-sand text-muted"
                }`}
              >
                {count}
              </span>
            </button>

            <div className="hidden sm:block">
              <Button href="/#featured" size="sm">
                Shop now
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-sand lg:hidden"
            >
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                <path
                  d="M0 1h16M0 9h10"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile menu */}
      <div
        aria-hidden={!menuVisible}
        inert={!menuVisible}
        className={`fixed inset-0 z-[55] bg-ink text-cream transition-opacity duration-[var(--dur-3)] lg:hidden ${
          menuVisible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="dt-grain flex h-full flex-col">
          <div className="flex h-[var(--header-h)] items-center justify-between px-[var(--gutter)]">
            <span className="font-display text-[1.125rem] tracking-tight">DOUGH THEORY</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex size-10 items-center justify-center rounded-full border border-cream/25"
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path
                  d="M1 1l11 11M12 1L1 12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-1 px-[var(--gutter)]">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-[2rem] leading-none tracking-tight transition-colors hover:text-strawberry"
              >
                <span className="font-mono text-[0.5625rem] tracking-[0.18em] text-cream/60">
                  0{i + 1}
                </span>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-4 px-[var(--gutter)] pb-10">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
              className="flex w-full items-center justify-between rounded-[var(--r-pill)] bg-cream px-6 py-4 text-ink"
            >
              <span className="font-medium">Your box</span>
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em]">
                {count} {count === 1 ? "item" : "items"} →
              </span>
            </button>
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-cream/60">
              Open today 8:00 — 20:00
            </p>
            <p className="text-body-sm text-cream/70">Zamalek · Sheikh Zayed</p>
          </div>
        </div>
      </div>

      <CartDrawer open={cartOpen} onClose={closeCart} />
    </>
  );
}
