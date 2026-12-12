"use client";

import { useState } from "react";
import Image from "next/image";
import { Leaf, Minus, Plus, Sparkles } from "lucide-react";
import { MenuItem, siteConfig } from "@/site.config";
import { CartItem, formatInr } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface MenuSectionProps {
  cart: CartItem[];
  onAdd: (item: Omit<CartItem, "quantity">) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export function MenuSection({ cart, onAdd, onUpdateQty }: MenuSectionProps) {
  const { eyebrow, title, subtitle, categories, items } = siteConfig.menuSection;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [egglessOnly, setEgglessOnly] = useState<boolean>(false);

  const filteredItems = items.filter((item) => {
    const matchCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchEggless = !egglessOnly || item.eggless;
    return matchCategory && matchEggless;
  });

  const getQty = (id: string) =>
    cart.find((entry) => entry.id === id)?.quantity ?? 0;

  return (
    <section
      id="menu"
      className="border-t border-border/70 bg-surface/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEgglessOnly((prev) => !prev)}
              aria-pressed={egglessOnly}
              className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors lg:self-auto ${
                egglessOnly
                  ? "border-jaggery bg-jaggery/15 text-jaggery"
                  : "border-border bg-card text-muted hover:text-ink"
              }`}
            >
              <Leaf className="h-4 w-4" aria-hidden="true" />
              <span>Eggless Only</span>
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                    active
                      ? "gradient-bg-warm text-white shadow-sm"
                      : "bg-card text-muted hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item: MenuItem) => {
            const qty = getQty(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] bg-card shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 w-full overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    {item.bestseller && (
                      <span className="gradient-bg-warm inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        Bestseller
                      </span>
                    )}
                    {item.eggless && (
                      <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-sm">
                        {item.vegan ? "Vegan · Eggless" : "Eggless"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted">
                      <span>{item.category}</span>
                      {item.ovenBatchTime && (
                        <span>Pull {item.ovenBatchTime}</span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <div>
                      <span className="text-xl font-bold text-ink">
                        {formatInr(item.priceInr)}
                      </span>
                      <span className="ml-1.5 text-xs text-muted">
                        / {item.weightOrSize}
                      </span>
                    </div>

                    {qty > 0 ? (
                      <div className="inline-flex items-center gap-2 rounded-full border border-jaggery/60 bg-surface px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-ink hover:bg-border/60"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-sm font-semibold text-ink">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-ink hover:bg-border/60"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onAdd({
                            id: item.id,
                            name: item.name,
                            priceInr: item.priceInr,
                            unitLabel: item.weightOrSize,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-jaggery hover:bg-jaggery/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
                      >
                        <Plus className="h-4 w-4 text-jaggery" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="mt-10 rounded-3xl bg-card p-10 text-center shadow-sm">
            <p className="font-display text-2xl text-ink">
              No items match this filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setEgglessOnly(false);
              }}
              className="mt-4 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink"
            >
              Reset menu filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
