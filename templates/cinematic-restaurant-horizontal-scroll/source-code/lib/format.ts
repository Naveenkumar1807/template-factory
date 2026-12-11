import { siteConfig } from "@/site.config";

/**
 * Formats an amount in Indian Rupees with "Rs." prefix (e.g. 1450 -> "Rs. 1,450").
 */
export function formatRs(amount: number): string {
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `Rs. ${formatted}`;
}

/**
 * Builds a pre-filled WhatsApp reservation URL from siteConfig.contact.whatsappNumber.
 */
export function buildWhatsAppUrl(message?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const text = encodeURIComponent(
    message && message.trim().length > 0
      ? message
      : siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${digits}?text=${text}`;
}
