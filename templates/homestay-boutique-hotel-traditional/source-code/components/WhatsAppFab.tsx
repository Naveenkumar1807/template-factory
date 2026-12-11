"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "./whatsapp";

export function WhatsAppFab() {
  const { contact } = siteConfig;

  return (
    <a
      href={buildWhatsAppUrl(contact.whatsappDefaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contact.whatsappButtonLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-brass/70 bg-indigo px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-sindoor"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{contact.whatsappButtonLabel}</span>
    </a>
  );
}
