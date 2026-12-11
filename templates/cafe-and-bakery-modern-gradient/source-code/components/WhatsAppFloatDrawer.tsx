"use client";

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
      {/* Persistent Floating WhatsApp Button */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        {totalCount > 0 && (
          <button
            type="button"
            onClick={onOpen}
            className="rounded-full border border-border bg-card/95 px-4 py-3 text-xs font-semibold text-ink shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5"
          >
            {totalCount} {totalCount === 1 ? "item" : "items"} ·{" "}
            <span className="font-mono">{formatInr(subtotal)}</span>
          </button>
        )}

        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat or order with Kora Bakehouse on WhatsApp"
          className="gradient-bg-warm inline-flex h-12 items-center gap-2 rounded-full px-4 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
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
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-border bg-card p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cinnamon">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="my-4 flex-1 overflow-y-auto">
              {cart.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted">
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
                        <p className="truncate text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="font-mono text-xs text-muted">
                          {formatInr(item.priceInr)} · {item.unitLabel}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-ink hover:bg-card"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.25rem] text-center font-mono text-xs font-semibold text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-ink hover:bg-card"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between text-sm font-semibold text-ink">
                <span>Subtotal (excl. 5% GST)</span>
                <span className="font-mono">{formatInr(subtotal)}</span>
              </div>
              <a
                href={directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-bg-warm flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Bag on WhatsApp</span>
              </a>
              <a
                href="#order"
                onClick={onClose}
                className="block w-full rounded-full border border-border bg-surface py-2.5 text-center text-xs font-semibold text-ink"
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
