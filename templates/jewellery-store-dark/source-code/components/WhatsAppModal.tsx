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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg bg-onyx border border-hairline text-ivory shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry modal"
          className="absolute top-5 right-5 p-2 border border-hairline text-ash hover:text-ivory hover:border-brass transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-brass mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Direct Atelier Concierge</span>
        </div>

        <h3
          id="wa-modal-title"
          className="font-display text-2xl sm:text-3xl leading-tight pr-8"
        >
          {enquiry.title}
        </h3>

        {(enquiry.sku || enquiry.spec || enquiry.priceInr) && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ash border-y border-hairline py-2.5">
            {enquiry.sku && <span>SKU: {enquiry.sku}</span>}
            {enquiry.spec && <span>{enquiry.spec}</span>}
            {enquiry.priceInr && (
              <span className="text-brass font-medium">{enquiry.priceInr}</span>
            )}
          </div>
        )}

        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash mb-1.5">
                Your Name (Optional)
              </span>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Ananya Deshmukh"
                className="w-full bg-atelier border border-hairline px-3 py-2.5 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash mb-1.5">
                City (Optional)
              </span>
              <input
                type="text"
                value={clientCity}
                onChange={(e) => setClientCity(e.target.value)}
                placeholder="e.g. Mumbai / Pune"
                className="w-full bg-atelier border border-hairline px-3 py-2.5 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none"
              />
            </label>
          </div>

          <div>
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash mb-2">
              Consultation Preference
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                "Private Salon Viewing",
                "Video Call Trial",
                "Insured Delivery Quote",
              ].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPreference(option)}
                  className={`px-3 py-2 text-xs text-left border transition-colors ${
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
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ash mb-1.5">
              Customisation / Sizing Note
            </span>
            <textarea
              rows={2}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Bangle size 2.4, wedding date in November, or request live bullion breakup"
              className="w-full bg-atelier border border-hairline px-3 py-2 text-sm text-ivory placeholder:text-ash/60 focus:border-brass focus:outline-none resize-none"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-brass text-[#0D0B0C] font-medium text-sm tracking-wide px-5 py-3.5 hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3.5 border border-hairline text-xs font-mono uppercase tracking-[0.16em] text-ash hover:text-ivory hover:border-brass transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
