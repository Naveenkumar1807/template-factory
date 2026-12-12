"use client";

import { useState } from "react";
import { Check, ChevronRight, Copy, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useToast } from "./Toast";

export function OffersBanner() {
  const { showToast } = useToast();
  const [dismissed, setDismissed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!siteConfig.offersBanner.enabled || dismissed) return null;

  const offers = siteConfig.offersBanner.items;
  if (!offers.length) return null;

  const currentOffer = offers[activeIndex % offers.length];

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedCode(code);
    showToast(`Promo code ${code} copied — apply it in your basket!`, "info");
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div
      role="region"
      aria-label="Current kitchen offers"
      className="relative z-40 bg-crimson text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
          <p className="truncate font-medium">
            <span>{currentOffer.headline}</span>
            <span className="hidden md:inline text-white/85">
              {" "}
              — {currentOffer.subtext}
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopy(currentOffer.code)}
            className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-xs font-semibold tracking-wider text-white transition hover:bg-black/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            aria-label={`Copy promo code ${currentOffer.code}`}
          >
            {copiedCode === currentOffer.code ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{currentOffer.code}</span>
              </>
            )}
          </button>

          {offers.length > 1 && (
            <button
              type="button"
              onClick={() => setActiveIndex((i) => (i + 1) % offers.length)}
              className="inline-flex items-center gap-0.5 rounded-md px-2 py-1 text-xs font-medium text-white/90 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              aria-label="Next kitchen offer"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="rounded-md p-1 text-white/80 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            aria-label="Dismiss offers banner"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
