import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={siteConfig.contact.whatsappFloatingLabel}
      className="btn-terracotta fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] shadow-2xl transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 sm:px-5"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">
        {siteConfig.contact.whatsappFloatingLabel}
      </span>
    </a>
  );
}
