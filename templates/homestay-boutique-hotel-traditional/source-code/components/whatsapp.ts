import { siteConfig } from "@/site.config";

/**
 * Formats an integer rupee amount using Indian numbering (e.g. ₹13,500).
 */
export function formatInr(amount: number): string {
  return `${siteConfig.rooms.currencySymbol}${amount.toLocaleString("en-IN")}`;
}

/**
 * Builds a wa.me deep link using the configured host WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
