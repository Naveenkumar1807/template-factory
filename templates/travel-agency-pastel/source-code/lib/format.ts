import { siteConfig, type PastelTone } from "@/site.config";

/** Format an integer amount as Indian Rupees (e.g. ₹42,500). */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Build a WhatsApp click-to-chat URL using site.config.ts contact number. */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Map a semantic PastelTone from site.config.ts to theme-aware surface + ink classes. */
export function getPastelToneClasses(tone: PastelTone): {
  surface: string;
  pill: string;
} {
  switch (tone) {
    case "mint":
      return {
        surface: "bg-pastel-mint text-pastel-mint-ink",
        pill: "bg-pastel-mint text-pastel-mint-ink border-border",
      };
    case "sky":
      return {
        surface: "bg-pastel-sky text-pastel-sky-ink",
        pill: "bg-pastel-sky text-pastel-sky-ink border-border",
      };
    case "butter":
      return {
        surface: "bg-pastel-butter text-pastel-butter-ink",
        pill: "bg-pastel-butter text-pastel-butter-ink border-border",
      };
    case "lavender":
      return {
        surface: "bg-pastel-lavender text-pastel-lavender-ink",
        pill: "bg-pastel-lavender text-pastel-lavender-ink border-border",
      };
    case "rose":
    default:
      return {
        surface: "bg-accent-soft text-ink",
        pill: "bg-accent-soft text-ink border-border",
      };
  }
}
