"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export function WhatsAppFloat() {
  const { whatsapp } = siteConfig.contact;
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setFooterVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const href = `https://wa.me/${whatsapp.numberE164}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.buttonLabel}
      aria-hidden={footerVisible}
      tabIndex={footerVisible ? -1 : 0}
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-accent px-5 py-3.5 text-sm font-medium text-accent-ink shadow-xl transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:bottom-6 sm:right-6 ${
        footerVisible
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4 text-accent-ink" aria-hidden="true" />
      <span className="hidden sm:inline">{whatsapp.buttonLabel}</span>
    </a>
  );
}
