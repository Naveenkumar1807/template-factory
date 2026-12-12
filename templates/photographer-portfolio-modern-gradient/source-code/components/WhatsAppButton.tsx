"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export function WhatsAppButton() {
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

  const { whatsappNumber, whatsappDefaultMessage, whatsappFloatingLabel } =
    siteConfig.contact;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappFloatingLabel}
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`indigo-btn fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] shadow-2xl transition duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo focus-visible:ring-offset-2 sm:px-5 ${
        hiddenOnFooter
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{whatsappFloatingLabel}</span>
    </a>
  );
}
