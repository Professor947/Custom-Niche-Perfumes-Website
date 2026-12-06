/**
 * Business settings — the ONE place to replace the brief's placeholders.
 *
 * Each value can be set via an environment variable (see .env.example) or by
 * editing the fallback string here. NEXT_PUBLIC_* values are safe to expose to
 * the browser; never put secrets in them.
 */

function num(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && value !== undefined && value !== "" ? n : fallback;
}

export const site = {
  /** [BRAND_NAME] */
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "Omar Khayyam",
  /** [CITY] */
  city: process.env.NEXT_PUBLIC_CITY || "Lahore",
  country: "Pakistan",
  /** Optional public email for the footer — leave empty to hide it. Briefs go to OWNER_EMAIL (server-side). */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  /** [WHATSAPP_NUMBER] — +92 format, e.g. +923001234567 */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+923154494795",
  /** [CALENDLY_URL] */
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-handle/consultation",
  /**
   * Minimum lead time by order size (total bottles). Orders above the last tier
   * have their timeline agreed with the client. Edit here to change the rules.
   */
  leadTimeTiers: [
    { maxBottles: 5, weeks: 1 },
    { maxBottles: 10, weeks: 2 },
    { maxBottles: 20, weeks: 3 },
    { maxBottles: 50, weeks: 4 },
  ],
  /** [MIN_ORDER_QTY] — 0 means no minimum */
  minOrderQty: num(process.env.NEXT_PUBLIC_MIN_ORDER_QTY, 0),
  /** Optional — leave empty to hide Instagram from the footer. */
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  instagramHandle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

/** Minimum lead time in weeks for an order size, or null when it is agreed case by case. */
export function minLeadWeeks(totalBottles: number): number | null {
  const tier = site.leadTimeTiers.find((t) => totalBottles <= t.maxBottles);
  return tier ? tier.weeks : null;
}

/** "+923154494795" → "+92 315 4494795" for display. */
export function formatPhone(n: string): string {
  const m = n.replace(/\s/g, "").match(/^\+92(\d{3})(\d{7})$/);
  return m ? `+92 ${m[1]} ${m[2]}` : n;
}

/** wa.me wants digits only, no plus sign. */
export function whatsappLink(message?: string): string {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}
