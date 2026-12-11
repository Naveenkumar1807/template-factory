import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/theme";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${siteConfig.whatsapp.buttonLabel} on WhatsApp`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-teal px-4 py-3 text-xs font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:opacity-95 sm:px-5 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{siteConfig.whatsapp.buttonLabel}</span>
    </a>
  );
}
