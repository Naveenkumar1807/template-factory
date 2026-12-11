"use client";

import { MessageCircle, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";

export function WhatsAppFloat() {
  const { totalItems, grandTotal, openDrawer } = useCart();

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.defaultWhatsappMessage
  )}`;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
      {totalItems > 0 && (
        <button
          type="button"
          onClick={openDrawer}
          className="inline-flex items-center gap-2 border border-ink bg-crimson px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
          aria-label={`Review ${totalItems} items in WhatsApp basket`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>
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
        className="inline-flex h-12 w-12 items-center justify-center border border-white/20 bg-leaf text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf sm:h-13 sm:w-auto sm:gap-2 sm:px-4"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
