"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/theme";

export function WhatsAppFloat() {
  const [hiddenOnFooter, setHiddenOnFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHiddenOnFooter(entry.isIntersecting);
        });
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
      aria-label="Chat with Prana Vihara on WhatsApp"
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-saffron px-5 py-3 text-xs font-semibold text-on-saffron shadow-xl transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-saffron/40 ${
        hiddenOnFooter ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Reserve on WhatsApp</span>
    </a>
  );
}
