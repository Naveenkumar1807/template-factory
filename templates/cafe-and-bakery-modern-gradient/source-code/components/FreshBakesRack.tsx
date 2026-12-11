"use client";

import Image from "next/image";
import { Check, Clock, Flame, Minus, Plus } from "lucide-react";
import { FreshBakeItem, siteConfig } from "@/site.config";
import { CartItem, formatInr } from "@/lib/whatsapp";

interface FreshBakesRackProps {
  cart: CartItem[];
  onAdd: (item: Omit<CartItem, "quantity">) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

function StatusPill({ status }: { status: FreshBakeItem["status"] }) {
  const styles =
    status === "Warm Out of Oven"
      ? "bg-cinnamon/15 text-cinnamon border-cinnamon/30"
      : status === "Cooling on Rack"
        ? "bg-jaggery/15 text-jaggery border-jaggery/30"
        : "bg-roseberry/15 text-roseberry border-roseberry/30";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${styles}`}
    >
      <Flame className="h-3 w-3" aria-hidden="true" />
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
        <div className="inline-flex items-center gap-2 rounded-full border border-jaggery/50 bg-surface px-2 py-1">
          <button
            type="button"
            onClick={() => onUpdateQty(bake.id, -1)}
            aria-label={`Decrease ${bake.name} quantity`}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-ink transition-colors hover:bg-border/60"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[1.5rem] text-center font-mono text-xs font-semibold text-ink">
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
        className="gradient-bg-warm inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Reserve Bake</span>
      </button>
    );
  };

  return (
    <section id="fresh-bakes" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cinnamon">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {subtitle}
          </p>
        </div>

        {/* Asymmetric Bento Rack: 1 Tall Featured Loaf + Stacked Batch List */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden sm:h-80">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                <StatusPill status={featured.status} />
                {featured.eggless && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-pistachio/30 bg-card/90 px-2.5 py-1 font-mono text-[11px] font-medium text-pistachio backdrop-blur-sm">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Eggless
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                  <span className="font-mono uppercase tracking-[0.12em]">
                    {featured.batchLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-ink">
                    <Clock className="h-3.5 w-3.5 text-jaggery" aria-hidden="true" />
                    {featured.pullTime}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {featured.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {featured.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
                <div>
                  <span className="font-mono text-xl font-semibold text-ink">
                    {formatInr(featured.priceInr)}
                  </span>
                  <span className="ml-2 font-mono text-xs text-muted">
                    / {featured.weight} · {featured.traysLeft}
                  </span>
                </div>
                {renderAction(featured)}
              </div>
            </div>
          </article>

          <div className="flex flex-col gap-5 lg:col-span-6">
            {rest.map((bake) => (
              <article
                key={bake.id}
                className="group grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm transition-colors hover:border-jaggery/50 sm:grid-cols-12"
              >
                <div className="relative h-44 sm:col-span-4 sm:h-auto">
                  <Image
                    src={bake.image}
                    alt={bake.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 200px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-5 sm:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusPill status={bake.status} />
                      <span className="font-mono text-[11px] text-muted">
                        {bake.pullTime} · {bake.traysLeft}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {bake.name}
                      </h3>
                      {bake.eggless && (
                        <span className="shrink-0 font-mono text-[11px] font-medium text-pistachio">
                          Eggless
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {bake.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                    <div className="font-mono">
                      <span className="text-base font-semibold text-ink">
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
      </div>
    </section>
  );
}
