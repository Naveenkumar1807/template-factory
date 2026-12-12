import { ThemePalette, siteConfig } from "@/site.config";

export function themeToCssVars(palette: ThemePalette): Record<string, string> {
  return {
    "--color-canvas": palette.canvas,
    "--color-surface": palette.surface,
    "--color-card": palette.card,
    "--color-ink": palette.ink,
    "--color-muted": palette.muted,
    "--color-border": palette.border,
    "--color-saffron": palette.saffron,
    "--color-on-saffron": palette.onSaffron,
  };
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
