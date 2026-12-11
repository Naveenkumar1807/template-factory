"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "./WhatsAppModal";

export function WhatsAppFab() {
  const href = buildWhatsAppUrl(siteConfig.contact.defaultWhatsappMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${siteConfig.brand.name}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-brass text-[#0D0B0C] px-4 py-3 shadow-xl border border-[#0D0B0C]/15 hover:opacity-95 transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] hidden sm:inline">
        WhatsApp Stylist
      </span>
    </a>
  );
}
