"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import { VegBadge } from "./VegBadge";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
    appliedPromo,
    promoError,
    applyPromoCode,
    clearPromoCode,
    discountAmount,
    deliveryFee,
    packagingFee,
    grandTotal,
  } = useCart();

  const { showToast } = useToast();

  const [promoInput, setPromoInput] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliverySlot, setDeliverySlot] = useState(
    siteConfig.cart.deliverySlots[0] ?? "Express Dispatch"
  );
  const [notes, setNotes] = useState("");
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const amountForFreeDelivery = Math.max(
    0,
    siteConfig.cart.freeDeliveryAbove - subtotal
  );

  const buildOrderMessage = () => {
    const cur = siteConfig.cart.currencySymbol;
    const lines: string[] = [
      `Namaste *${siteConfig.brand.name}*! I would like to place a direct delivery order:`,
      "",
      "*ORDER ITEMS:*",
      ...items.map(
        (entry, idx) =>
          `${idx + 1}. ${entry.dish.name} x ${entry.quantity} — ${cur}${
            entry.dish.price * entry.quantity
          }`
      ),
      "",
      `Item Subtotal: ${cur}${subtotal}`,
      `Earthen & Foil Packaging: ${cur}${packagingFee}`,
      `Delivery Fee: ${deliveryFee === 0 ? "FREE" : `${cur}${deliveryFee}`}`,
    ];

    if (appliedPromo && discountAmount > 0) {
      lines.push(
        `Promo Applied (${appliedPromo.code}): -${cur}${discountAmount}`
      );
    }

    lines.push(`*Total Payable: ${cur}${grandTotal}*`);
    lines.push("");
    lines.push(`*Delivery Slot:* ${deliverySlot}`);
    if (customerName.trim()) lines.push(`*Name:* ${customerName.trim()}`);
    if (customerPhone.trim()) lines.push(`*Phone:* ${customerPhone.trim()}`);
    if (deliveryAddress.trim())
      lines.push(`*Address:* ${deliveryAddress.trim()}`);
    if (notes.trim()) lines.push(`*Cooking / Spice Notes:* ${notes.trim()}`);

    return lines.join("\n");
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    buildOrderMessage()
  )}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedSummary(true);
    showToast("Order summary copied to clipboard", "info");
    setTimeout(() => setCopiedSummary(false), 2200);
  };

  const handleApplyPromo = () => {
    const ok = applyPromoCode(promoInput);
    if (ok) {
      showToast(`Promo code ${promoInput.trim().toUpperCase()} applied`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        aria-label="Close order basket"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-hairline bg-canvas text-ink shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline bg-surface px-5 py-4">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-crimson" aria-hidden="true" />
            <div>
              <h2
                id="cart-drawer-title"
                className="font-display text-xl font-bold text-ink"
              >
                Your WhatsApp Basket
              </h2>
              <p className="text-xs font-medium tabular-nums text-muted">
                {totalItems} {totalItems === 1 ? "dish" : "dishes"} selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-full border border-hairline bg-card p-2 text-ink transition hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            aria-label="Close basket drawer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="h-10 w-10 text-muted/60"
                aria-hidden="true"
              />
              <p className="mt-4 font-display text-2xl font-bold text-ink">
                Your basket is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-muted">
                Add royal thalis, copper handi curries, or dum biryani to build
                an instant WhatsApp order.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-white transition hover:bg-copper"
              >
                Browse Kitchen Menu
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Free Delivery Meter */}
              <div className="rounded-xl border border-hairline bg-surface p-3.5 text-sm">
                {amountForFreeDelivery > 0 ? (
                  <p className="text-muted">
                    Add{" "}
                    <span className="font-bold tabular-nums text-ink">
                      {siteConfig.cart.currencySymbol}
                      {amountForFreeDelivery}
                    </span>{" "}
                    more for{" "}
                    <span className="font-semibold text-leaf">
                      FREE South Delhi delivery
                    </span>
                    .
                  </p>
                ) : (
                  <p className="font-medium text-leaf">
                    Complimentary delivery unlocked for this order.
                  </p>
                )}
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-card">
                {items.map((entry) => (
                  <li
                    key={entry.dish.id}
                    className="flex items-start justify-between gap-3 p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <VegBadge isVeg={entry.dish.isVeg} />
                        <span className="truncate text-sm font-semibold text-ink">
                          {entry.dish.name}
                        </span>
                      </div>
                      <p className="mt-1 text-xs tabular-nums text-muted">
                        {siteConfig.cart.currencySymbol}
                        {entry.dish.price} each
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="inline-flex items-center rounded-full border border-hairline bg-surface">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(entry.dish.id, entry.quantity - 1)
                          }
                          className="rounded-l-full px-2.5 py-1.5 text-ink transition hover:bg-crimson hover:text-white"
                          aria-label={`Decrease ${entry.dish.name}`}
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="px-2 text-xs font-bold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(entry.dish.id, entry.quantity + 1)
                          }
                          className="rounded-r-full px-2.5 py-1.5 text-ink transition hover:bg-crimson hover:text-white"
                          aria-label={`Increase ${entry.dish.name}`}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(entry.dish.id)}
                        className="p-1 text-muted transition hover:text-crimson"
                        aria-label={`Remove ${entry.dish.name}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code Box */}
              <div className="rounded-2xl border border-hairline bg-card p-4">
                <label
                  htmlFor="promo-code-input"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  <Tag className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                  <span>Apply Kitchen Promo Code</span>
                </label>

                <div className="mt-2.5 flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try RASOI120 or FIRST15"
                    className="flex-1 rounded-xl border border-hairline bg-canvas px-3 py-2 text-sm uppercase text-ink placeholder:normal-case placeholder:text-muted focus:border-crimson focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-xl bg-crimson px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-copper"
                  >
                    Apply
                  </button>
                </div>

                {promoError && (
                  <p className="mt-1.5 text-xs font-medium text-crimson">
                    {promoError}
                  </p>
                )}

                {appliedPromo && (
                  <div className="mt-2.5 flex items-center justify-between rounded-lg bg-leaf/10 px-3 py-2 text-xs text-ink">
                    <span>
                      <strong>{appliedPromo.code}</strong> applied (-
                      {siteConfig.cart.currencySymbol}
                      {discountAmount})
                    </span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="font-medium underline hover:text-crimson"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Delivery Details Form */}
              <div className="space-y-3 rounded-2xl border border-hairline bg-card p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Delivery Details (Included in WhatsApp Message)
                </p>

                <div>
                  <label
                    htmlFor="delivery-slot"
                    className="block text-xs font-medium text-muted"
                  >
                    Preferred Dispatch Window
                  </label>
                  <select
                    id="delivery-slot"
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  >
                    {siteConfig.cart.deliverySlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-xs font-medium text-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="mt-1 w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="block text-xs font-medium text-muted"
                    >
                      Phone Number
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="mt-1 w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="delivery-address"
                    className="block text-xs font-medium text-muted"
                  >
                    Delivery Address &amp; Landmark
                  </label>
                  <textarea
                    id="delivery-address"
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Flat / House No., Block, Hauz Khas / South Delhi"
                    className="mt-1 w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cooking-notes"
                    className="block text-xs font-medium text-muted"
                  >
                    Special Request (Jain / Spice Level / Cutlery)
                  </label>
                  <input
                    id="cooking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g. Medium spice, no plastic cutlery"
                    className="mt-1 w-full rounded-xl border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-crimson focus:outline-none"
                  />
                </div>
              </div>

              {/* Bill Summary */}
              <div className="space-y-2 rounded-2xl border border-hairline bg-surface p-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Item Subtotal</span>
                  <span className="font-medium tabular-nums text-ink">
                    {siteConfig.cart.currencySymbol}
                    {subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Earthen &amp; Foil Packaging</span>
                  <span className="font-medium tabular-nums text-ink">
                    {siteConfig.cart.currencySymbol}
                    {packagingFee}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Delivery Charge</span>
                  <span className="font-medium tabular-nums text-ink">
                    {deliveryFee === 0
                      ? "FREE"
                      : `${siteConfig.cart.currencySymbol}${deliveryFee}`}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-leaf">
                    <span>Promo Savings</span>
                    <span className="font-semibold tabular-nums">
                      -{siteConfig.cart.currencySymbol}
                      {discountAmount}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-hairline pt-2.5 text-base font-bold text-ink">
                  <span>Total Payable</span>
                  <span className="tabular-nums">
                    {siteConfig.cart.currencySymbol}
                    {grandTotal}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-hairline bg-surface p-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                Send Order on WhatsApp · {siteConfig.cart.currencySymbol}
                {grandTotal}
              </span>
            </a>

            <div className="flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-ink"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
                    <span>Copied order text</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy order text</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  clearCart();
                  showToast("Basket cleared", "info");
                }}
                className="text-xs font-medium text-muted underline transition hover:text-crimson"
              >
                Clear Basket
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
