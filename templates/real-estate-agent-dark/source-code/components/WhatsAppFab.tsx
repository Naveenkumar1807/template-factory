import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp: ${siteConfig.whatsapp.floatingLabel}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-copper px-4 py-3 text-xs font-semibold text-white shadow-xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">{siteConfig.whatsapp.floatingLabel}</span>
    </a>
  );
}
