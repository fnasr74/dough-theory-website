/**
 * Shop phone number in international format, digits only (no +, no spaces).
 *
 * Replace it in one of two ways — nothing else in the code needs to change:
 *   1. Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local, or
 *   2. Edit the fallback below.
 */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "201000000000";

export const FREE_DELIVERY_THRESHOLD = 600;

export const DELIVERY_FEE = 45;

export const SHOP_NAME = "Dough Theory";

/** Canonical origin used for metadata, sitemap and structured data. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://doughtheory.co"
).replace(/\/$/, "");
