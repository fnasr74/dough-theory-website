"use client";

import {
  CART_STORAGE_KEY,
  MAX_QUANTITY,
  parseStoredCart,
  type CartLine,
} from "@/lib/cart";

/**
 * The cart lives outside React so every component (header, product cards,
 * drawer, any future page) reads the same state. localStorage is written on
 * every change and read once on the client; other tabs stay in sync through
 * the native `storage` event.
 */

const EMPTY: CartLine[] = [];

let snapshot: CartLine[] = EMPTY;
let hydrated = false;
let storageBound = false;
const listeners = new Set<() => void>();

function readStoredCart(): CartLine[] {
  try {
    return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return EMPTY;
  }
}

function writeStoredCart(lines: CartLine[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* quota or privacy mode — the cart still works for this session */
  }
}

function notify() {
  for (const listener of [...listeners]) listener();
}

function ensureHydrated() {
  if (hydrated) return;
  hydrated = true;
  snapshot = readStoredCart();
}

function commit(next: CartLine[]) {
  snapshot = next;
  writeStoredCart(next);
  notify();
}

function handleStorage(event: StorageEvent) {
  if (event.key !== CART_STORAGE_KEY) return;
  hydrated = true;
  snapshot = parseStoredCart(event.newValue);
  notify();
}

/* — Store API ------------------------------------------------------------ */

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  if (!hydrated) {
    hydrated = true;
    snapshot = readStoredCart();
    // Let React settle the hydration pass before announcing the stored cart.
    queueMicrotask(notify);
  }

  if (!storageBound && typeof window !== "undefined") {
    storageBound = true;
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): CartLine[] {
  return snapshot;
}

export function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

/* — Mutations ------------------------------------------------------------ */

export function addToCart(slug: string, quantity = 1) {
  ensureHydrated();
  const existing = snapshot.find((line) => line.slug === slug);

  if (!existing) {
    commit([...snapshot, { slug, quantity: Math.min(quantity, MAX_QUANTITY) }]);
    return;
  }

  commit(
    snapshot.map((line) =>
      line.slug === slug
        ? { ...line, quantity: Math.min(line.quantity + quantity, MAX_QUANTITY) }
        : line,
    ),
  );
}

export function removeFromCart(slug: string) {
  ensureHydrated();
  commit(snapshot.filter((line) => line.slug !== slug));
}

export function incrementLine(slug: string) {
  ensureHydrated();
  commit(
    snapshot.map((line) =>
      line.slug === slug
        ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) }
        : line,
    ),
  );
}

export function decrementLine(slug: string) {
  ensureHydrated();
  commit(
    snapshot
      .map((line) =>
        line.slug === slug ? { ...line, quantity: line.quantity - 1 } : line,
      )
      .filter((line) => line.quantity > 0),
  );
}

export function setLineQuantity(slug: string, quantity: number) {
  ensureHydrated();
  if (quantity < 1) {
    removeFromCart(slug);
    return;
  }
  commit(
    snapshot.map((line) =>
      line.slug === slug
        ? { ...line, quantity: Math.min(Math.floor(quantity), MAX_QUANTITY) }
        : line,
    ),
  );
}

export function clearCart() {
  ensureHydrated();
  commit(EMPTY);
}
