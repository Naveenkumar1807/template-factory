import { siteConfig } from "@/site.config";

/**
 * Formats a numeric price in Indian Rupees (e.g. 14500 -> "₹14,500").
 */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL using siteConfig.contact.whatsappNumber.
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
