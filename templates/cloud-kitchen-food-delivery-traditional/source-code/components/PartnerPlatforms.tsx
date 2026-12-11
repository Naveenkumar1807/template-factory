"use client";

import { ExternalLink, MessageCircle, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";

export function PartnerPlatforms() {
  const { openDrawer } = useCart();

  return (
    <section
      id="order-partners"
      className="border-b border-hairline bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Direct Kitchen Ordering Column */}
          <div className="flex flex-col justify-between border border-ink bg-surface p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
                {siteConfig.partners.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                {siteConfig.partners.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {siteConfig.partners.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                {siteConfig.partners.directPerks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-leaf"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2 bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-copper"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open WhatsApp Basket</span>
              </button>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center border border-ink bg-card px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-canvas"
              >
                Call {siteConfig.contact.phone}
              </a>
            </div>
          </div>

          {/* Swiggy & Zomato Partner Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            {/* Swiggy */}
            <div className="flex flex-col justify-between border border-hairline bg-card p-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
                  <span className="font-display text-2xl font-bold text-ink">
                    {siteConfig.partners.swiggy.name}
                  </span>
                  <span className="border border-brass/50 bg-brass/10 px-2 py-0.5 font-mono text-[11px] font-bold text-brass">
                    {siteConfig.partners.swiggy.badge}
                  </span>
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  Avg. Delivery: {siteConfig.partners.swiggy.deliveryEta}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {siteConfig.partners.swiggy.highlights}
                </p>
              </div>

              <a
                href={siteConfig.partners.swiggy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-between border border-ink bg-surface px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:border-brass hover:bg-brass hover:text-white"
              >
                <span>{siteConfig.partners.swiggy.cta}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Zomato */}
            <div className="flex flex-col justify-between border border-hairline bg-card p-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
                  <span className="font-display text-2xl font-bold text-ink">
                    {siteConfig.partners.zomato.name}
                  </span>
                  <span className="border border-crimson/40 bg-crimson/10 px-2 py-0.5 font-mono text-[11px] font-bold text-crimson">
                    {siteConfig.partners.zomato.badge}
                  </span>
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
                  Avg. Delivery: {siteConfig.partners.zomato.deliveryEta}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {siteConfig.partners.zomato.highlights}
                </p>
              </div>

              <a
                href={siteConfig.partners.zomato.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-between border border-ink bg-surface px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:border-crimson hover:bg-crimson hover:text-white"
              >
                <span>{siteConfig.partners.zomato.cta}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
