import { formatPrice, type CartLine } from "@/lib/cart";
import { products } from "@/lib/products";
import { WHATSAPP_NUMBER } from "@/lib/site";

export type OrderDetails = {
  fullName: string;
  phone: string;
  address: string;
  notes: string;
};

export type OrderErrors = Partial<Record<keyof OrderDetails, string>>;

export const EMPTY_ORDER: OrderDetails = {
  fullName: "",
  phone: "",
  address: "",
  notes: "",
};

/** Digits only, so "+20 101 234 5678" and "01012345678" both work. */
export function normalizePhone(value: string): string {
  return value.replace(/[\s\-()]/g, "");
}

export function validateOrder(details: OrderDetails): OrderErrors {
  const errors: OrderErrors = {};

  const name = details.fullName.trim();
  if (!name) {
    errors.fullName = "Please enter your full name.";
  } else if (name.length < 3) {
    errors.fullName = "That looks too short — use your first and last name.";
  } else if (!/^[\p{L}\p{M}\s'.-]+$/u.test(name)) {
    errors.fullName = "Letters, spaces, apostrophes and hyphens only.";
  }

  const phone = normalizePhone(details.phone);
  if (!phone) {
    errors.phone = "Please enter a phone number we can reach you on.";
  } else if (!/^(?:\+?20|0020|0)?1[0125]\d{8}$/.test(phone)) {
    errors.phone = "Enter a valid Egyptian mobile number, e.g. 010 1234 5678.";
  }

  const address = details.address.trim();
  if (!address) {
    errors.address = "We need an address to deliver to.";
  } else if (address.length < 10) {
    errors.address = "Add the building, street and area so the driver finds you.";
  }

  if (details.notes.length > 300) {
    errors.notes = "Keep notes under 300 characters.";
  }

  return errors;
}

const productBySlug = new Map(products.map((product) => [product.slug, product]));

export function buildOrderMessage(
  details: OrderDetails,
  lines: CartLine[],
  totals: { subtotal: number; delivery: number; total: number },
): string {
  const items = lines.map((line) => {
    const product = productBySlug.get(line.slug);
    const name = product?.name ?? line.slug;
    const price = (product?.price ?? 0) * line.quantity;
    return `• ${line.quantity} × ${name} — ${formatPrice(price)} EGP`;
  });

  const rows = [
    "DOUGH THEORY — New order",
    "------------------------------",
    `Name: ${details.fullName.trim()}`,
    `Phone: ${normalizePhone(details.phone)}`,
    `Address: ${details.address.trim().replace(/\s+/g, " ")}`,
  ];

  if (details.notes.trim()) {
    rows.push(`Notes: ${details.notes.trim()}`);
  }

  rows.push(
    "",
    "Order:",
    ...items,
    "",
    `Subtotal: ${formatPrice(totals.subtotal)} EGP`,
    `Delivery: ${totals.delivery === 0 ? "Free" : `${formatPrice(totals.delivery)} EGP`}`,
    `Total: ${formatPrice(totals.total)} EGP`,
    "",
    "Payment on delivery.",
  );

  return rows.join("\n");
}

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
