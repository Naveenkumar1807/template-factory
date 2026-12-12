"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppFab() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp: ${siteConfig.whatsapp.floatingLabel}`}
      aria-hidden={footerVisible}
      tabIndex={footerVisible ? -1 : 0}
      className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-copper px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        footerVisible
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">{siteConfig.whatsapp.floatingLabel}</span>
    </a>
  );
}
