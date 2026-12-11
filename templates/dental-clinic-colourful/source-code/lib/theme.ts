import { AccentKey, siteConfig } from "@/site.config";

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.number.replace(/[^0-9]/g, "");
  const message = customMessage ?? siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const accentBadgeClasses: Record<AccentKey, string> = {
  teal: "bg-teal/12 text-teal border-teal/30",
  coral: "bg-coral/12 text-coral border-coral/30",
  amber: "bg-amber/12 text-amber border-amber/30",
  cobalt: "bg-cobalt/12 text-cobalt border-cobalt/30",
};

export const accentBarClasses: Record<AccentKey, string> = {
  teal: "bg-teal",
  coral: "bg-coral",
  amber: "bg-amber",
  cobalt: "bg-cobalt",
};

export const accentBorderTopClasses: Record<AccentKey, string> = {
  teal: "border-t-teal",
  coral: "border-t-coral",
  amber: "border-t-amber",
  cobalt: "border-t-cobalt",
};

export const accentTextClasses: Record<AccentKey, string> = {
  teal: "text-teal",
  coral: "text-coral",
  amber: "text-amber",
  cobalt: "text-cobalt",
};
