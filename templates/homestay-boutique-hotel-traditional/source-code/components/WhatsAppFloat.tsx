"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "./whatsapp";

export function WhatsAppFloat() {
  const { contact } = siteConfig;
  const [hiddenOnFooter, setHiddenOnFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHiddenOnFooter(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(contact.whatsappDefaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contact.whatsappButtonLabel}
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-indigo px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-teak sm:bottom-6 sm:right-6 ${
        hiddenOnFooter
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{contact.whatsappButtonLabel}</span>
    </a>
  );
}
