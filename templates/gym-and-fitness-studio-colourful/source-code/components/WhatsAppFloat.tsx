"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const [hiddenOnFooter, setHiddenOnFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHiddenOnFooter(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PaceLab Athletic on WhatsApp"
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-accentInk shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-accentHover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:bottom-6 sm:right-6 ${
        hiddenOnFooter
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4 fill-current" />
      <span className="hidden sm:inline">WhatsApp Studio</span>
      <span className="sm:hidden">Chat</span>
    </a>
  );
}
