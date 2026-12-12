"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export default function WhatsAppButton() {
  const { whatsapp } = siteConfig.contact;
  const [hiddenOnFooter, setHiddenOnFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHiddenOnFooter(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const href = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
    whatsapp.defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp.buttonLabel}
      aria-hidden={hiddenOnFooter}
      tabIndex={hiddenOnFooter ? -1 : 0}
      className={`fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-5 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
        hiddenOnFooter
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">{whatsapp.buttonLabel}</span>
    </a>
  );
}
