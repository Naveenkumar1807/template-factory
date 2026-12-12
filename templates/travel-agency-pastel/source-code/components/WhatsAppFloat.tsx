"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/format";
import { siteConfig } from "@/site.config";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.brand.name} on WhatsApp`}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-border bg-accent px-4 py-3 text-sm font-medium text-accent-ink shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Trip Desk</span>
    </a>
  );
}
