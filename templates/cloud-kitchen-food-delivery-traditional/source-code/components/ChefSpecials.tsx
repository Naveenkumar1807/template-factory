"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Minus,
  Plus,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import { VegBadge } from "./VegBadge";
import { Reveal } from "./Reveal";

export function ChefSpecials() {
  const { addItem, updateQuantity, getQuantity, openDrawer } = useCart();
  const { showToast } = useToast();
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const distance = Math.round(el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="specials"
      className="border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
                {siteConfig.specialsSection.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.specialsSection.title}
              </h2>
            </div>

            <div className="flex items-end justify-between gap-4 md:flex-col md:items-end">
              <p className="max-w-md text-base leading-relaxed text-muted md:text-right">
                {siteConfig.specialsSection.description}
              </p>

              {/* Mobile Slider Controls */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => scrollSlider("prev")}
                  aria-label="Previous chef special"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:border-crimson hover:text-crimson"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollSlider("next")}
                  aria-label="Next chef special"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition hover:border-crimson hover:text-crimson"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile horizontal slider / Desktop editorial asymmetric spread */}
        <div
          ref={sliderRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:overflow-visible lg:pb-0"
        >
          {siteConfig.specialsSection.items.map((special, index) => {
            const dish = siteConfig.dishes.find((d) => d.id === special.dishId);
            const qty = dish ? getQuantity(dish.id) : 0;
            const spanClass =
              index === 0
                ? "lg:col-span-6"
                : index === 1
                  ? "lg:col-span-3"
                  : "lg:col-span-3";

            return (
              <article
                key={special.id}
                className={`group flex w-[85vw] shrink-0 snap-start flex-col sm:w-[68vw] lg:w-auto ${spanClass}`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-2xl bg-surface ${
                    index === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={special.image}
                    alt={special.imageAlt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 1024px) 85vw, 50vw"
                        : "(max-width: 1024px) 85vw, 25vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-canvas/95 px-3.5 py-1 text-xs font-semibold text-crimson shadow-sm backdrop-blur-sm">
                    {special.editionTag}
                  </div>
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <VegBadge isVeg={special.isVeg} showLabel />
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="text-sm text-muted line-through">
                          {siteConfig.cart.currencySymbol}
                          {special.originalPrice}
                        </span>
                        <span className="text-xl font-bold text-ink">
                          {siteConfig.cart.currencySymbol}
                          {special.price}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink">
                      {special.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-crimson">
                      {special.subtitle}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {special.story}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    {dish && qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          addItem(dish);
                          showToast(`Added ${dish.name} to your basket`);
                          openDrawer();
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add to Basket</span>
                      </button>
                    ) : dish ? (
                      <div className="inline-flex items-center rounded-full border border-crimson bg-surface px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(dish.id, qty - 1)}
                          className="rounded-full p-2 text-ink transition hover:bg-crimson hover:text-white"
                          aria-label={`Decrease quantity of ${dish.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-3 text-sm font-bold tabular-nums text-ink">
                          {qty} in basket
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(dish.id, qty + 1)}
                          className="rounded-full p-2 text-ink transition hover:bg-crimson hover:text-white"
                          aria-label={`Increase quantity of ${dish.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : null}

                    <div className="flex items-center gap-2.5 text-sm font-medium">
                      <a
                        href={siteConfig.partners.swiggy.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted transition hover:text-crimson"
                      >
                        Swiggy <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <span className="text-hairline" aria-hidden="true">
                        /
                      </span>
                      <a
                        href={siteConfig.partners.zomato.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted transition hover:text-crimson"
                      >
                        Zomato <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
