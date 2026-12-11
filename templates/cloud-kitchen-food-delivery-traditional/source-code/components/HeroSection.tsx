"use client";

import Image from "next/image";
import { ArrowDownRight, MessageCircle, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";

export function HeroSection() {
  const { addItem, openDrawer } = useCart();

  const featuredDish = siteConfig.dishes.find(
    (d) => d.id === siteConfig.hero.featuredDishId
  );

  const whatsappQuickHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.defaultWhatsappMessage
  )}`;

  const handleOrderFeatured = () => {
    if (featuredDish) {
      addItem(featuredDish);
      openDrawer();
    }
  };

  return (
    <section className="border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Broadsheet Issue Line */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span>{siteConfig.hero.issueLabel}</span>
          <span className="flex items-center gap-2 text-ink">
            <span className="inline-block h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
            {siteConfig.brand.kitchenStatus}
          </span>
        </div>

        {/* Editorial Magazine Asymmetric Grid */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left Typographic Column (7 cols) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappQuickHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <MessageCircle className="h-4 w-4 text-leaf" aria-hidden="true" />
                <span>{siteConfig.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Editorial Dispatch Folio Metadata */}
            <div className="mt-10 border-t border-hairline pt-4">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
                <span className="font-mono uppercase tracking-wider">
                  {siteConfig.hero.dispatchNote}
                </span>
                <span className="font-mono uppercase tracking-wider text-brass">
                  FSSAI Reg. {siteConfig.brand.fssaiNumber}
                </span>
              </div>
            </div>
          </div>

          {/* Right Broadsheet Photographic Plate (6 cols) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <figure className="border border-hairline bg-card p-2.5 sm:p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                <Image
                  src={siteConfig.hero.image}
                  alt={siteConfig.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-crimson">
                    Masthead Plate No. 01
                  </span>
                  <span className="mt-0.5 block font-display text-base font-semibold text-ink">
                    {siteConfig.hero.featuredCaption}
                  </span>
                </div>
                {featuredDish && (
                  <button
                    type="button"
                    onClick={handleOrderFeatured}
                    className="inline-flex items-center gap-1.5 border border-ink bg-canvas px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-crimson hover:border-crimson hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Thali · ₹{featuredDish.price}</span>
                  </button>
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
