"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { siteConfig, type DietaryCategory } from "@/site.config";
import { formatRs } from "@/lib/format";
import { Reveal } from "@/components/Reveal";

type MenuTab = "all" | DietaryCategory;

const TAB_LABELS: { id: MenuTab; label: string }[] = [
  { id: "all", label: "All Plates" },
  { id: "veg", label: "Vegetarian" },
  { id: "non-veg", label: "Non-Vegetarian" },
  { id: "tasting", label: "Tasting Flights" },
];

function DietaryLabel({ dietary }: { dietary: DietaryCategory }) {
  const label =
    dietary === "veg"
      ? "Veg"
      : dietary === "non-veg"
        ? "Non-Veg"
        : "Tasting";

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
      <span
        aria-hidden="true"
        className={`inline-block h-2 w-2 rounded-full ${
          dietary === "tasting" ? "bg-ember" : "border border-ember bg-ember/25"
        }`}
      />
      <span>{label}</span>
    </span>
  );
}

export function SignatureMenu() {
  const { signatureMenu } = siteConfig;
  const [activeTab, setActiveTab] = useState<MenuTab>("all");

  const counts = useMemo(() => {
    const tally: Record<MenuTab, number> = {
      all: signatureMenu.dishes.length,
      veg: 0,
      "non-veg": 0,
      tasting: 0,
    };
    for (const dish of signatureMenu.dishes) {
      tally[dish.dietary] += 1;
    }
    return tally;
  }, [signatureMenu.dishes]);

  const filteredDishes = useMemo(() => {
    if (activeTab === "all") return signatureMenu.dishes;
    return signatureMenu.dishes.filter((dish) => dish.dietary === activeTab);
  }, [activeTab, signatureMenu.dishes]);

  return (
    <section
      id="menu"
      className="border-b border-line bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 border-b border-line pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
                {signatureMenu.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
                {signatureMenu.heading}
              </h2>
              <p className="mt-3 text-base text-muted sm:text-lg">
                {signatureMenu.subheading}
              </p>
            </div>

            {/* Interactive Menu Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter menu by dietary preference"
              className="flex flex-wrap items-center gap-2"
            >
              {TAB_LABELS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                      selected
                        ? "border-ember bg-ember text-ember-contrast"
                        : "border-line bg-card text-ink hover:border-ember"
                    }`}
                  >
                    {tab.label} ({counts[tab.id]})
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Horizontal slider on mobile, editorial 2/3-col grid on tablet+ */}
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-12 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {filteredDishes.map((dish, idx) => (
            <Reveal
              key={dish.id}
              delayMs={idx * 60}
              className="w-[82vw] shrink-0 snap-start md:w-auto"
            >
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card">
                  <Image
                    src={dish.image}
                    alt={dish.imageAlt}
                    fill
                    sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/65 via-transparent to-transparent"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0B0A09]/80 px-3.5 py-1 text-xs font-semibold text-[#F5F0E8] backdrop-blur-md">
                    {dish.course}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <DietaryLabel dietary={dish.dietary} />
                  <span className="text-xs font-medium text-muted">
                    {dish.spiceNote}
                  </span>
                </div>

                <div className="mt-2.5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-ember-ink">
                    {dish.name}
                  </h3>
                  <span className="shrink-0 font-display text-xl font-semibold text-ember-ink">
                    {formatRs(dish.priceRs)}
                  </span>
                </div>

                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  {dish.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
