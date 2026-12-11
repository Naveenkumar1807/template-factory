import { AccentKey, ThemePalette, siteConfig } from "@/site.config";

export function themeToCssVars(palette: ThemePalette): Record<string, string> {
  return {
    "--color-canvas": palette.canvas,
    "--color-surface": palette.surface,
    "--color-card": palette.card,
    "--color-ink": palette.ink,
    "--color-muted": palette.muted,
    "--color-border": palette.border,
    "--color-saffron": palette.saffron,
    "--color-magenta": palette.magenta,
    "--color-peacock": palette.peacock,
    "--color-turmeric": palette.turmeric,
    "--color-terracotta": palette.terracotta,
  };
}

export function accentStyles(accent: AccentKey) {
  switch (accent) {
    case "saffron":
      return {
        text: "text-saffron",
        bg: "bg-saffron",
        softBg: "bg-saffron/12",
        border: "border-saffron/40",
        ring: "ring-saffron/30",
        dot: "bg-saffron",
      };
    case "magenta":
      return {
        text: "text-magenta",
        bg: "bg-magenta",
        softBg: "bg-magenta/12",
        border: "border-magenta/40",
        ring: "ring-magenta/30",
        dot: "bg-magenta",
      };
    case "peacock":
      return {
        text: "text-peacock",
        bg: "bg-peacock",
        softBg: "bg-peacock/12",
        border: "border-peacock/40",
        ring: "ring-peacock/30",
        dot: "bg-peacock",
      };
    case "turmeric":
      return {
        text: "text-turmeric",
        bg: "bg-turmeric",
        softBg: "bg-turmeric/15",
        border: "border-turmeric/40",
        ring: "ring-turmeric/30",
        dot: "bg-turmeric",
      };
  }
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
