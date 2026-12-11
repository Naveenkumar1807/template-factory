"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/theme";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Prana Vihara on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1E1633] px-4 py-3 text-xs font-semibold text-[#FAF4EC] shadow-xl ring-2 ring-saffron/70 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron dark:bg-saffron dark:text-white dark:ring-[#FAF4EC]/30"
    >
      <MessageCircle className="h-4 w-4 text-[#FB923C] dark:text-white" />
      <span className="hidden sm:inline">Reserve on WhatsApp</span>
    </a>
  );
}
