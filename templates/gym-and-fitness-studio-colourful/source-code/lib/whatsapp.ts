import { siteConfig } from "@/site.config";

/**
 * Builds a wa.me deep link using the studio WhatsApp number configured in site.config.ts.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats an integer amount into Indian Rupee grouping (e.g., ₹4,499).
 */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
