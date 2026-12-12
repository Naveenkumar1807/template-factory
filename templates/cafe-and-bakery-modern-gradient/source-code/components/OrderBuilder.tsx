"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { siteConfig } from "@/site.config";
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppLink,
  CartItem,
  formatInr,
} from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface OrderBuilderProps {
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  onAddSuggested: () => void;
}

export function OrderBuilder({
  cart,
  onUpdateQty,
  onClearCart,
  onAddSuggested,
}: OrderBuilderProps) {
  const { eyebrow, title, subtitle, pickupSlots, deliveryNote, gstNote } =
    siteConfig.whatsappOrder;

  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">(
    "pickup",
  );
  const [pickupSlot, setPickupSlot] = useState<string>(pickupSlots[0]);
  const [customerName, setCustomerName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.priceInr * item.quantity,
    0,
  );
  const gst = Math.round(subtotal * 0.05);
  const dispatchFee = fulfillment === "delivery" && cart.length > 0 ? 60 : 0;
  const total = subtotal + gst + dispatchFee;

  const whatsappUrl = buildWhatsAppLink(
    buildOrderWhatsAppMessage({
      items: cart,
      fulfillment,
      pickupSlot,
      customerName,
      notes,
    }),
  );

  return (
    <section
      id="order"
      className="mesh-aura-light border-t border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Form Controls */}
            <div className="rounded-[2rem] bg-card p-6 shadow-sm sm:p-9 lg:col-span-7">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {subtitle}
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <span className="block text-sm font-semibold text-ink">
                    1. Fulfillment Mode
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment("pickup")}
                      className={`rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        fulfillment === "pickup"
                          ? "border-jaggery bg-jaggery/10 text-ink"
                          : "border-border bg-surface/60 text-muted hover:text-ink"
                      }`}
                    >
                      <p className="text-sm font-semibold">
                        Counter Pickup (Bandra West)
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        Zero dispatch fee · Warm from rack
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFulfillment("delivery")}
                      className={`rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        fulfillment === "delivery"
                          ? "border-jaggery bg-jaggery/10 text-ink"
                          : "border-border bg-surface/60 text-muted hover:text-ink"
                      }`}
                    >
                      <p className="text-sm font-semibold">
                        Local Delivery (Within 5 km)
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        Flat ₹60 courier dispatch
                      </p>
                    </button>
                  </div>
                  <p className="mt-2.5 text-sm text-muted">{deliveryNote}</p>
                </div>

                <div>
                  <label
                    htmlFor="pickup-slot"
                    className="block text-sm font-semibold text-ink"
                  >
                    2. Preferred Batch / Pickup Window
                  </label>
                  <select
                    id="pickup-slot"
                    value={pickupSlot}
                    onChange={(e) => setPickupSlot(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink focus:border-jaggery focus:outline-none"
                  >
                    {pickupSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-sm font-semibold text-ink"
                    >
                      3. Your Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ananya Rao"
                      className="mt-2 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-jaggery focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-sm font-semibold text-ink"
                    >
                      4. Slicing or Coffee Notes
                    </label>
                    <input
                      id="order-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Slice loaf thick, oat milk"
                      className="mt-2 w-full rounded-2xl border border-border bg-surface/70 px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-jaggery focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live WhatsApp Basket Summary */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-card p-6 shadow-sm sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-border/80 pb-4">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag
                      className="h-5 w-5 text-jaggery"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      Your Order Bag
                    </h3>
                  </div>
                  {cart.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-jaggery"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {cart.length === 0 ? (
                  <div className="my-8 rounded-2xl border border-dashed border-border bg-surface/50 p-6 text-center">
                    <p className="font-display text-xl text-ink">
                      Your bakery bag is empty
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Add loaves, pastries, or pour-overs from Today&apos;s Fresh
                      Bakes or Menu—or load our morning combo.
                    </p>
                    <button
                      type="button"
                      onClick={onAddSuggested}
                      className="mt-4 rounded-full border border-jaggery/50 bg-card px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-jaggery/10"
                    >
                      + Load Morning Sourdough &amp; Coffee Combo
                    </button>
                  </div>
                ) : (
                  <ul className="my-5 divide-y divide-border/70">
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

                        <div className="flex items-center gap-2.5">
                          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease ${item.name}`}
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
                              aria-label={`Increase ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-ink hover:bg-card"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="min-w-[4rem] text-right text-sm font-semibold text-ink">
                            {formatInr(item.priceInr * item.quantity)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="border-t border-border/80 pt-5">
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted">
                    <dt>Subtotal</dt>
                    <dd className="font-semibold text-ink">{formatInr(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-muted">
                    <dt>Est. 5% GST</dt>
                    <dd className="font-semibold text-ink">{formatInr(gst)}</dd>
                  </div>
                  {dispatchFee > 0 && (
                    <div className="flex justify-between text-muted">
                      <dt>Local Delivery</dt>
                      <dd className="font-semibold text-ink">{formatInr(dispatchFee)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border/70 pt-3 text-base font-bold text-ink">
                    <dt>Estimated Total</dt>
                    <dd>{formatInr(total)}</dd>
                  </div>
                </dl>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg-warm mt-5 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-semibold text-white shadow-md transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>
                    {cart.length > 0
                      ? `Send Order on WhatsApp (${formatInr(total)})`
                      : "Message Bakehouse on WhatsApp"}
                  </span>
                </a>
                <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                  {gstNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
