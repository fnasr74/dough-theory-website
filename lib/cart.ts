import { products } from "@/lib/products";

export type CartLine = {
  slug: string;
  quantity: number;
};

export const CART_STORAGE_KEY = "dough-theory.cart.v1";
export const MAX_QUANTITY = 24;

/** Reads a stored cart defensively — anything malformed is dropped. */
export function parseStoredCart(raw: string | null | undefined): CartLine[] {
  if (!raw) return [];

  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];

    const known = new Map(products.map((p) => [p.slug, p]));
    const seen = new Set<string>();
    const lines: CartLine[] = [];

    for (const entry of data) {
      if (typeof entry !== "object" || entry === null) continue;
      const { slug, quantity } = entry as { slug?: unknown; quantity?: unknown };
      if (typeof slug !== "string" || typeof quantity !== "number") continue;
      if (!known.has(slug) || seen.has(slug)) continue;
      if (!Number.isFinite(quantity) || quantity < 1) continue;

      seen.add(slug);
      lines.push({ slug, quantity: Math.min(Math.floor(quantity), MAX_QUANTITY) });
    }

    return lines;
  } catch {
    return [];
  }
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function subtotalOf(lines: CartLine[]): number {
  const prices = new Map(products.map((p) => [p.slug, p.price]));
  return lines.reduce(
    (total, line) => total + (prices.get(line.slug) ?? 0) * line.quantity,
    0,
  );
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(value);
}
