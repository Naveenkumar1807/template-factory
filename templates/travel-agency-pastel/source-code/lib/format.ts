import { siteConfig } from "@/site.config";

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.number.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    customMessage?.trim() || siteConfig.whatsapp.defaultMessage,
  );
  return `https://wa.me/${digits}?text=${message}`;
}
