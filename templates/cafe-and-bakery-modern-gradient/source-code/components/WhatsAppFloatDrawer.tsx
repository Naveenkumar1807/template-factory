"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Minus, Plus, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppLink,
  CartItem,
  formatInr,
} from "@/lib/whatsapp";

interface WhatsAppFloatDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
}

export function WhatsAppFloatDrawer({
  open,
  onClose,
  onOpen,
  cart,
  onUpdateQty,
}: WhatsAppFloatDrawerProps) {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.08 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0,
  );
  const directUrl = buildWhatsAppLink(
    cart.length > 0
      ? buildOrderWhatsAppMessage({
          items: cart,
          fulfillment: "pickup",
          pickupSlot: siteConfig.whatsappOrder.pickupSlots[0],
          customerName: "",
          notes: "",
        })
      : siteConfig.contact.whatsappDefaultMessage,
  );

  return (
    <>
      {/* Footer-aware Floating WhatsApp Action */}
      <div
        aria-hidden={footerVisible}
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2.5 transition-all duration-300 motion-reduce:transition-none ${
          footerVisible
            ? "pointer-events-none translate-y-4 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        {totalCount > 0 && (
          <button
            type="button"
            tabIndex={footerVisible ? -1 : 0}
            onClick={onOpen}
            className="rounded-full border border-border bg-card/95 px-4 py-3 text-sm font-semibold text-ink shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5"
          >
            {totalCount} {totalCount === 1 ? "item" : "items"} ·{" "}
            <span>{formatInr(subtotal)}</span>
          </button>
        )}

        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={footerVisible ? -1 : 0}
          aria-label="Chat or order with Kora Bakehouse on WhatsApp"
          className="gradient-bg-warm inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      {/* Slide-over Order Tray */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp order bag"
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-border bg-card p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold text-jaggery">
                  {siteConfig.brand.name}
                </p>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  WhatsApp Order Tray
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order tray"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-jaggery"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="my-4 flex-1 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-base text-muted">
                  Your bag is currently empty. Add fresh bakes or coffees from
                  the menu to build a WhatsApp order.
                </p>
              ) : (
                <ul className="divide-y divide-border/70">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-base font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="text-sm text-muted">
                          {formatInr(item.priceInr)} · {item.unitLabel}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-card"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-sm font-semibold text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-card"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between text-base font-semibold text-ink">
                <span>Subtotal (excl. 5% GST)</span>
                <span>{formatInr(subtotal)}</span>
              </div>
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-bg-warm flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-white shadow-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Bag on WhatsApp</span>
              </a>
              <a
                href="#order"
                onClick={onClose}
                className="block w-full rounded-full border border-border bg-surface py-2.5 text-center text-sm font-semibold text-ink transition-colors hover:border-jaggery"
              >
                Choose Pickup Slot &amp; Notes
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
