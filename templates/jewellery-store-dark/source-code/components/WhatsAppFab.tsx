"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "./WhatsAppModal";

export function WhatsAppFab() {
  const [hiddenOnFooter, setHiddenOnFooter] = useState(false);

  useEffect(() => {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHiddenOnFooter(entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  const href = buildWhatsAppUrl(siteConfig.contact.defaultWhatsappMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${siteConfig.brand.name}`}
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-brass px-4 py-3 text-sm font-semibold text-brassInk shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 ${
        hiddenOnFooter
          ? "pointer-events-none translate-y-3 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Stylist</span>
    </a>
  );
}
