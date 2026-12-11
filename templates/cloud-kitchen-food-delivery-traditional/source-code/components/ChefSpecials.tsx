"use client";

import Image from "next/image";
import { Plus, Minus, ExternalLink } from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";
import { VegBadge } from "./VegBadge";

export function ChefSpecials() {
  const { addItem, updateQuantity, getQuantity, openDrawer } = useCart();

  return (
    <section id="specials" className="border-b border-hairline bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 gap-4 border-b border-hairline pb-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
              {siteConfig.specialsSection.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {siteConfig.specialsSection.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted md:col-span-5 md:text-right">
            {siteConfig.specialsSection.description}
          </p>
        </div>

        {/* Asymmetric 2-Column Editorial Spread (7 / 5 split) */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {siteConfig.specialsSection.items.map((special, index) => {
            const dish = siteConfig.dishes.find((d) => d.id === special.dishId);
            const qty = dish ? getQuantity(dish.id) : 0;
            const isLead = index === 0;

            return (
              <article
                key={special.id}
                className={`flex flex-col border border-hairline bg-card ${
                  isLead ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-surface ${
                    isLead ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={special.image}
                    alt={special.imageAlt}
                    fill
                    sizes={isLead ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 border border-hairline bg-canvas/95 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-crimson">
                    {special.editionTag}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <VegBadge isVeg={special.isVeg} showLabel />
                      <div className="flex items-baseline gap-2 font-mono">
                        <span className="text-sm text-muted line-through">
                          {siteConfig.cart.currencySymbol}
                          {special.originalPrice}
                        </span>
                        <span className="text-lg font-bold text-ink">
                          {siteConfig.cart.currencySymbol}
                          {special.price}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                      {special.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-brass">
                      {special.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {special.story}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    {dish && qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          addItem(dish);
                          openDrawer();
                        }}
                        className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas transition hover:bg-crimson hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add to WhatsApp Basket</span>
                      </button>
                    ) : dish ? (
                      <div className="inline-flex items-center border border-ink bg-surface">
                        <button
                          type="button"
                          onClick={() => updateQuantity(dish.id, qty - 1)}
                          className="px-3 py-2 text-ink hover:bg-crimson hover:text-white"
                          aria-label={`Decrease quantity of ${dish.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-3 font-mono text-xs font-bold text-ink">
                          {qty} in basket
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(dish.id, qty + 1)}
                          className="px-3 py-2 text-ink hover:bg-crimson hover:text-white"
                          aria-label={`Increase quantity of ${dish.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : null}

                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <a
                        href={siteConfig.partners.swiggy.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-brass"
                      >
                        Swiggy <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <span className="text-hairline" aria-hidden="true">
                        /
                      </span>
                      <a
                        href={siteConfig.partners.zomato.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-crimson"
                      >
                        Zomato <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
