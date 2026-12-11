"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Flame, Minus, Plus, Search, ShoppingBag, Sparkles } from "lucide-react";
import { siteConfig, type DishItem } from "@/site.config";
import { useCart } from "./CartContext";
import { VegBadge } from "./VegBadge";

export function DishGrid() {
  const { addItem, updateQuantity, getQuantity, totalItems, subtotal, openDrawer } =
    useCart();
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
        className="inline-flex items-center gap-0.5 font-mono text-[11px] text-muted"
        title={`Spice level: ${level}`}
      >
        {Array.from({ length: count }).map((_, i) => (
          <Flame
            key={i}
            className="h-3 w-3 text-crimson"
            aria-hidden="true"
          />
        ))}
        <span className="ml-1">{level}</span>
      </span>
    );
  };

  return (
    <section id="menu" className="border-b border-hairline bg-surface/50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 border-b border-hairline pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
              Daily Kitchen Menu
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Craft Your Feast &amp; Order via WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 self-start border border-ink bg-card px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-canvas md:self-auto"
          >
            <ShoppingBag className="h-4 w-4 text-crimson" aria-hidden="true" />
            <span>
              View Basket ({totalItems}) · {siteConfig.cart.currencySymbol}
              {subtotal}
            </span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
                  className={`border px-3.5 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson sm:text-sm ${
                    active
                      ? "border-ink bg-ink text-canvas"
                      : "border-hairline bg-card text-muted hover:border-ink hover:text-ink"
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
              className={`inline-flex items-center gap-2 border px-3 py-2 text-xs font-semibold transition ${
                vegOnly
                  ? "border-leaf bg-leaf/10 text-ink"
                  : "border-hairline bg-card text-muted hover:text-ink"
              }`}
            >
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-leaf">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
              </span>
              <span>Pure Veg Only</span>
            </button>

            <button
              type="button"
              onClick={() => setSpecialsOnly((v) => !v)}
              aria-pressed={specialsOnly}
              className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-semibold transition ${
                specialsOnly
                  ? "border-brass bg-brass/15 text-ink"
                  : "border-hairline bg-card text-muted hover:text-ink"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              <span>Bestsellers</span>
            </button>

            <div className="relative flex-1 sm:w-52 sm:flex-none">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes..."
                aria-label="Search dishes"
                className="w-full border border-hairline bg-card py-2 pl-8 pr-3 text-xs text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Dish Grid */}
        {filteredDishes.length === 0 ? (
          <div className="mt-10 border border-hairline bg-card p-10 text-center">
            <p className="font-display text-xl font-semibold text-ink">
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
              className="mt-4 border border-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink hover:bg-ink hover:text-canvas"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => {
              const qty = getQuantity(dish.id);
              return (
                <article
                  key={dish.id}
                  className="group flex flex-col border border-hairline bg-card transition-colors hover:border-ink/40"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
                    <Image
                      src={dish.image}
                      alt={dish.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      {dish.isBestseller && (
                        <span className="border border-hairline bg-canvas/95 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-crimson">
                          Bestseller
                        </span>
                      )}
                      {dish.isChefSpecial && (
                        <span className="border border-hairline bg-ink/90 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-canvas">
                          Chef&apos;s Pick
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <VegBadge isVeg={dish.isVeg} />
                          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                            {dish.category}
                          </span>
                        </div>
                        {renderSpiceIndicator(dish.spiceLevel)}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-ink">
                        {dish.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-brass">
                        {dish.craftNote}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {dish.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-hairline pt-4">
                      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
                        <span>{dish.serves}</span>
                        <span>Ready in {dish.prepTime}</span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2 font-mono">
                          <span className="text-lg font-bold text-ink">
                            {siteConfig.cart.currencySymbol}
                            {dish.price}
                          </span>
                          {dish.originalPrice && (
                            <span className="text-xs text-muted line-through">
                              {siteConfig.cart.currencySymbol}
                              {dish.originalPrice}
                            </span>
                          )}
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => addItem(dish)}
                            className="inline-flex items-center gap-1.5 border border-ink bg-surface px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-crimson hover:border-crimson hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="inline-flex items-center border border-crimson bg-crimson text-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(dish.id, qty - 1)}
                              className="px-2.5 py-2 transition hover:bg-black/20"
                              aria-label={`Remove one ${dish.name}`}
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="px-2.5 font-mono text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(dish.id, qty + 1)}
                              className="px-2.5 py-2 transition hover:bg-black/20"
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
