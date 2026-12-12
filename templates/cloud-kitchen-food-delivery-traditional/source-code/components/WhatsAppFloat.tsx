"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";

export function WhatsAppFloat() {
  const { totalItems, grandTotal, openDrawer } = useCart();
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.defaultWhatsappMessage
  )}`;

  return (
    <div
      className={`fixed bottom-4 right-4 z-40 flex items-center gap-2.5 transition-all duration-300 sm:bottom-6 sm:right-6 ${
        footerVisible
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {totalItems > 0 && (
        <button
          type="button"
          onClick={openDrawer}
          className="inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-3 text-xs font-semibold text-white shadow-xl transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson sm:text-sm"
          aria-label={`Review ${totalItems} items in WhatsApp basket`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">
            Basket ({totalItems}) · {siteConfig.cart.currencySymbol}
            {grandTotal}
          </span>
        </button>
      )}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order or chat with Virasat Rasoi on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-leaf text-white shadow-xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf sm:h-12 sm:w-auto sm:gap-2 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
