"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Flame, Minus, Plus, Search, ShoppingBag, Sparkles } from "lucide-react";
import { siteConfig, type DishItem } from "@/site.config";
import { useCart } from "./CartContext";
import { useToast } from "./Toast";
import { VegBadge } from "./VegBadge";
import { Reveal } from "./Reveal";

export function DishGrid() {
  const { addItem, updateQuantity, getQuantity, totalItems, subtotal, openDrawer } =
    useCart();
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [specialsOnly, setSpecialsOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return siteConfig.dishes.filter((dish) => {
      if (selectedCategory !== "All" && dish.category !== selectedCategory) {
        return false;
      }
      if (vegOnly && !dish.isVeg) return false;
      if (specialsOnly && !dish.isChefSpecial && !dish.isBestseller) return false;
      if (q) {
        const hay = `${dish.name} ${dish.craftNote} ${dish.description} ${dish.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, vegOnly, specialsOnly, searchQuery]);

  const renderSpiceIndicator = (level: DishItem["spiceLevel"]) => {
    const count = level === "Mild" ? 1 : level === "Medium" ? 2 : 3;
    return (
      <span
        className="inline-flex items-center gap-0.5 text-xs font-medium text-muted"
        title={`Spice level: ${level}`}
      >
        {Array.from({ length: count }).map((_, i) => (
          <Flame
            key={i}
            className="h-3.5 w-3.5 text-crimson"
            aria-hidden="true"
          />
        ))}
        <span className="ml-1">{level}</span>
      </span>
    );
  };

  return (
    <section
      id="menu"
      className="border-b border-hairline bg-surface/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
                {siteConfig.menuSection.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {siteConfig.menuSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {siteConfig.menuSection.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center gap-2.5 self-start rounded-full border border-hairline bg-card px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson md:self-auto"
            >
              <ShoppingBag className="h-4 w-4 text-crimson" aria-hidden="true" />
              <span className="tabular-nums">
                View Basket ({totalItems}) · {siteConfig.cart.currencySymbol}
                {subtotal}
              </span>
            </button>
          </div>
        </Reveal>

        {/* Filter Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Dish categories"
            className="flex flex-wrap gap-2"
          >
            {siteConfig.categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                    active
                      ? "bg-crimson text-white shadow-sm"
                      : "border border-hairline bg-card text-muted hover:border-crimson/50 hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Toggles + Search */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                vegOnly
                  ? "border-leaf bg-leaf/15 text-ink"
                  : "border-hairline bg-card text-muted hover:text-ink"
              }`}
            >
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm border border-leaf">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
              </span>
              <span>Pure Veg Only</span>
            </button>

            <button
              type="button"
              onClick={() => setSpecialsOnly((v) => !v)}
              aria-pressed={specialsOnly}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                specialsOnly
                  ? "border-crimson bg-crimson/10 text-crimson"
                  : "border-hairline bg-card text-muted hover:text-ink"
              }`}
            >
              <Sparkles className="h-4 w-4 text-crimson" aria-hidden="true" />
              <span>Bestsellers</span>
            </button>

            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search dishes"
                className="w-full rounded-full border border-hairline bg-card py-2 pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-crimson focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Dish Grid */}
        {filteredDishes.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-card p-12 text-center shadow-sm">
            <p className="font-display text-2xl font-bold text-ink">
              No dishes match your active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setVegOnly(false);
                setSpecialsOnly(false);
                setSearchQuery("");
              }}
              className="mt-5 rounded-full bg-crimson px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-copper"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => {
              const qty = getQuantity(dish.id);
              return (
                <article
                  key={dish.id}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                    <Image
                      src={dish.image}
                      alt={dish.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                      {dish.isBestseller && (
                        <span className="rounded-full bg-canvas/95 px-3 py-1 text-xs font-semibold text-crimson shadow-sm backdrop-blur-sm">
                          Bestseller
                        </span>
                      )}
                      {dish.isChefSpecial && (
                        <span className="rounded-full bg-ink/90 px-3 py-1 text-xs font-semibold text-canvas shadow-sm">
                          Chef&apos;s Pick
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <VegBadge isVeg={dish.isVeg} />
                          <span className="text-xs font-medium text-muted">
                            {dish.category}
                          </span>
                        </div>
                        {renderSpiceIndicator(dish.spiceLevel)}
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ink">
                        {dish.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-crimson">
                        {dish.craftNote}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-muted">
                        {dish.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-hairline pt-4">
                      <div className="mb-3 flex items-center justify-between text-xs font-medium text-muted">
                        <span>{dish.serves}</span>
                        <span>Ready in {dish.prepTime}</span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="text-xl font-bold text-ink">
                            {siteConfig.cart.currencySymbol}
                            {dish.price}
                          </span>
                          {dish.originalPrice && (
                            <span className="text-sm text-muted line-through">
                              {siteConfig.cart.currencySymbol}
                              {dish.originalPrice}
                            </span>
                          )}
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              addItem(dish);
                              showToast(`Added ${dish.name} to basket`);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-surface px-4 py-2 text-sm font-semibold text-ink transition hover:border-crimson hover:bg-crimson hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="inline-flex items-center rounded-full bg-crimson text-white shadow-sm">
                            <button
                              type="button"
                              onClick={() => updateQuantity(dish.id, qty - 1)}
                              className="rounded-l-full px-3 py-2 transition hover:bg-black/20"
                              aria-label={`Remove one ${dish.name}`}
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="px-2.5 text-sm font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(dish.id, qty + 1)}
                              className="rounded-r-full px-3 py-2 transition hover:bg-black/20"
                              aria-label={`Add one more ${dish.name}`}
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
