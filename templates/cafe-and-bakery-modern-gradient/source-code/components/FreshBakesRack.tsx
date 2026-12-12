"use client";

import Image from "next/image";
import { Check, Clock, Flame, Minus, Plus } from "lucide-react";
import { FreshBakeItem, siteConfig } from "@/site.config";
import { CartItem, formatInr } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface FreshBakesRackProps {
  cart: CartItem[];
  onAdd: (item: Omit<CartItem, "quantity">) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

function StatusTag({ status }: { status: FreshBakeItem["status"] }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-jaggery shadow-sm backdrop-blur-sm">
      <Flame className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  );
}

export function FreshBakesRack({
  cart,
  onAdd,
  onUpdateQty,
}: FreshBakesRackProps) {
  const { eyebrow, title, subtitle, items } = siteConfig.freshBakesSection;
  const featured = items.find((i) => i.featured) ?? items[0];
  const rest = items.filter((i) => i.id !== featured.id);

  const getQty = (id: string) =>
    cart.find((item) => item.id === id)?.quantity ?? 0;

  const renderAction = (bake: FreshBakeItem) => {
    const qty = getQty(bake.id);
    if (qty > 0) {
      return (
        <div className="inline-flex items-center gap-2 rounded-full border border-jaggery/50 bg-surface px-2.5 py-1">
          <button
            type="button"
            onClick={() => onUpdateQty(bake.id, -1)}
            aria-label={`Decrease ${bake.name} quantity`}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-ink transition-colors hover:bg-border/60"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[1.5rem] text-center text-sm font-semibold text-ink">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => onUpdateQty(bake.id, 1)}
            aria-label={`Increase ${bake.name} quantity`}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-ink transition-colors hover:bg-border/60"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() =>
          onAdd({
            id: bake.id,
            name: bake.name,
            priceInr: bake.priceInr,
            unitLabel: bake.weight,
          })
        }
        className="gradient-bg-warm inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Reserve Bake</span>
      </button>
    );
  };

  return (
    <section id="fresh-bakes" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-border/80 pb-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-jaggery">{eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* Mobile Horizontal Slider (< lg) */}
        <div
          aria-label="Today's fresh bakes slider"
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:hidden"
        >
          {items.map((bake) => (
            <article
              key={bake.id}
              className="flex w-[84vw] max-w-sm shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2rem] bg-card shadow-sm transition-transform duration-300"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={bake.image}
                  alt={bake.imageAlt}
                  fill
                  sizes="84vw"
                  className="object-cover"
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <StatusTag status={bake.status} />
                  {bake.eggless && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-sm">
                      <Check className="h-3.5 w-3.5 text-jaggery" aria-hidden="true" />
                      Eggless
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-muted">
                    {bake.pullTime} · {bake.traysLeft}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                    {bake.name}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">
                    {bake.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                  <div>
                    <span className="text-lg font-bold text-ink">
                      {formatInr(bake.priceInr)}
                    </span>
                    <span className="ml-1.5 text-xs text-muted">
                      / {bake.weight}
                    </span>
                  </div>
                  {renderAction(bake)}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop Asymmetric Bento Rack (>= lg) */}
        <Reveal delayMs={100}>
          <div className="mt-10 hidden grid-cols-12 gap-7 lg:grid">
            <article className="group flex flex-col justify-between overflow-hidden rounded-[2rem] bg-card shadow-sm transition-transform duration-300 hover:-translate-y-1 lg:col-span-6">
              <div className="relative h-80 w-full overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <StatusTag status={featured.status} />
                  {featured.eggless && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-sm">
                      <Check className="h-3.5 w-3.5 text-jaggery" aria-hidden="true" />
                      Eggless
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
                    <span className="font-medium">{featured.batchLabel}</span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                      <Clock className="h-4 w-4 text-jaggery" aria-hidden="true" />
                      {featured.pullTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold text-ink">
                    {featured.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {featured.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
                  <div>
                    <span className="text-2xl font-bold text-ink">
                      {formatInr(featured.priceInr)}
                    </span>
                    <span className="ml-2 text-sm text-muted">
                      / {featured.weight} · {featured.traysLeft}
                    </span>
                  </div>
                  {renderAction(featured)}
                </div>
              </div>
            </article>

            <div className="flex flex-col gap-6 lg:col-span-6">
              {rest.map((bake) => (
                <article
                  key={bake.id}
                  className="group grid grid-cols-12 overflow-hidden rounded-[1.75rem] bg-card shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="relative col-span-4 h-full min-h-[180px] overflow-hidden">
                    <Image
                      src={bake.image}
                      alt={bake.imageAlt}
                      fill
                      sizes="240px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="col-span-8 flex flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-jaggery">
                          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                          {bake.status}
                        </span>
                        <span className="text-xs font-medium text-muted">
                          {bake.pullTime} · {bake.traysLeft}
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {bake.name}
                        </h3>
                        {bake.eggless && (
                          <span className="shrink-0 text-xs font-semibold text-jaggery">
                            Eggless
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {bake.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                      <div>
                        <span className="text-lg font-bold text-ink">
                          {formatInr(bake.priceInr)}
                        </span>
                        <span className="ml-1.5 text-xs text-muted">
                          / {bake.weight}
                        </span>
                      </div>
                      {renderAction(bake)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
