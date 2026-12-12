import { siteConfig } from "@/site.config";

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.number.replace(/[^0-9]/g, "");
  const message = customMessage ?? siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
