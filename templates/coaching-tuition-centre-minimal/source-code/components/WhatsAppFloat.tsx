import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export function WhatsAppFloat() {
  const { whatsapp } = siteConfig.contact;
  const href = `https://wa.me/${whatsapp.numberE164}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.buttonLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-accent bg-accent px-4 py-3 font-mono text-xs font-medium uppercase tracking-wider text-accent-ink shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <MessageCircle className="h-4 w-4 text-accent-ink" aria-hidden="true" />
      <span className="hidden sm:inline">{whatsapp.buttonLabel}</span>
    </a>
  );
}
