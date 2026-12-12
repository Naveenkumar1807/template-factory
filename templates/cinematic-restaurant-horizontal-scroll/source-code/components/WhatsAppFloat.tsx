"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function WhatsAppFloat() {
  const [hideForFooter, setHideForFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHideForFooter(entry.isIntersecting);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={siteConfig.contact.whatsappFloatLabel}
      className={`btn-ember fixed bottom-6 right-5 z-40 inline-flex items-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:right-7 ${
        hideForFooter
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100 hover:scale-[1.03]"
      }`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">
        {siteConfig.contact.whatsappFloatLabel}
      </span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
