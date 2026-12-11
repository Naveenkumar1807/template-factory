"use client";

import { useState } from "react";
import { Check, Copy, Sparkles, X, ChevronRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function OffersBanner() {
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
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    }
  };

  return (
    <div
      role="region"
      aria-label="Current kitchen offers"
      className="relative z-40 border-b border-hairline bg-crimson text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 text-xs sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-200" aria-hidden="true" />
          <p className="truncate font-medium tracking-tight">
            <span>{currentOffer.headline}</span>
            <span className="hidden md:inline text-white/85">
              {" "}
              — {currentOffer.subtext}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleCopy(currentOffer.code)}
            className="inline-flex items-center gap-1.5 border border-white/40 bg-black/15 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-white transition hover:bg-black/30 focus:outline-none focus:ring-2 focus:ring-white/60"
            aria-label={`Copy promo code ${currentOffer.code}`}
          >
            {copiedCode === currentOffer.code ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" />
                <span>COPIED</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>{currentOffer.code}</span>
              </>
            )}
          </button>

          {offers.length > 1 && (
            <button
              type="button"
              onClick={() => setActiveIndex((i) => (i + 1) % offers.length)}
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[11px] font-medium text-white/90 underline-offset-2 hover:text-white hover:underline focus:outline-none"
              aria-label="Next kitchen offer"
            >
              <span>Next</span>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="p-1 text-white/80 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Dismiss offers banner"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
