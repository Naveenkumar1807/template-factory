"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const [hiddenOnFooter, setHiddenOnFooter] = useState(false);

  useEffect(() => {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHiddenOnFooter(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.brand.name} on WhatsApp`}
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-accent text-accentInk shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
        hiddenOnFooter
          ? "opacity-0 translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0 hover:scale-[1.03]"
      }`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="text-sm font-semibold">WhatsApp Concierge</span>
    </a>
  );
}
