"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, X, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";

export interface EnquiryContext {
  title: string;
  sku?: string;
  spec?: string;
  priceInr?: string;
  prefillMessage?: string;
}

interface WhatsAppModalProps {
  enquiry: EnquiryContext | null;
  onClose: () => void;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppModal({ enquiry, onClose }: WhatsAppModalProps) {
  const [clientName, setClientName] = useState("");
  const [clientCity, setClientCity] = useState("");
  const [preference, setPreference] = useState("Private Salon Viewing");
  const [customNote, setCustomNote] = useState("");

  useEffect(() => {
    if (!enquiry) return;
    setCustomNote("");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enquiry, onClose]);

  if (!enquiry) return null;

  const baseMessage =
    enquiry.prefillMessage ||
    `Namaste ${siteConfig.brand.name}, I would like to enquire about ${enquiry.title}${
      enquiry.sku ? ` (SKU: ${enquiry.sku})` : ""
    }${enquiry.priceInr ? ` listed at ${enquiry.priceInr}` : ""}.`;

  const composedMessage = [
    baseMessage,
    `Preferred Consultation: ${preference}.`,
    clientName.trim() ? `Name: ${clientName.trim()}.` : null,
    clientCity.trim() ? `City: ${clientCity.trim()}.` : null,
    customNote.trim() ? `Note: ${customNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  const whatsappHref = buildWhatsAppUrl(composedMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full rounded-t-3xl border border-hairline bg-onyx p-6 text-ivory shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ash transition-colors hover:border-brass hover:text-ivory"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-brass">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Direct Atelier Concierge</span>
        </div>

        <h3
          id="wa-modal-title"
          className="pr-10 font-display text-2xl leading-tight sm:text-3xl"
        >
          {enquiry.title}
        </h3>

        {(enquiry.sku || enquiry.spec || enquiry.priceInr) && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-y border-hairline py-3 text-sm text-ash tabular-nums">
            {enquiry.sku && <span>Ref: {enquiry.sku}</span>}
            {enquiry.spec && <span>{enquiry.spec}</span>}
            {enquiry.priceInr && (
              <span className="font-semibold text-brass">
                {enquiry.priceInr}
              </span>
            )}
          </div>
        )}

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ash">
                Your Name (Optional)
              </span>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Ananya Deshmukh"
                className="w-full rounded-xl border border-hairline bg-atelier px-3.5 py-2.5 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ash">
                City (Optional)
              </span>
              <input
                type="text"
                value={clientCity}
                onChange={(e) => setClientCity(e.target.value)}
                placeholder="e.g. Mumbai / Pune"
                className="w-full rounded-xl border border-hairline bg-atelier px-3.5 py-2.5 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
              />
            </label>
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-ash">
              Consultation Preference
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                "Private Salon Viewing",
                "Video Call Trial",
                "Insured Delivery Quote",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPreference(option)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    preference === option
                      ? "border-brass bg-brass/15 text-ivory"
                      : "border-hairline bg-atelier text-ash hover:text-ivory"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ash">
              Customisation or Sizing Note
            </span>
            <textarea
              rows={2}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Bangle size 2.4, wedding in November, or request live bullion breakup"
              className="w-full resize-none rounded-xl border border-hairline bg-atelier px-3.5 py-2.5 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brass px-5 py-3.5 text-sm font-semibold text-brassInk transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-hairline px-5 py-3.5 text-sm font-medium text-ash transition-colors hover:border-brass hover:text-ivory"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
