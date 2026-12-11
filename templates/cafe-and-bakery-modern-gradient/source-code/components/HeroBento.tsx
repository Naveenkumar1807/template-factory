import Image from "next/image";
import { ArrowRight, Clock, Coffee, Flame } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatInr } from "@/lib/whatsapp";

interface HeroBentoProps {
  onJumpToOrder: () => void;
}

export function HeroBento({ onJumpToOrder }: HeroBentoProps) {
  const { hero, brand } = siteConfig;

  return (
    <section
      id="top"
      className="mesh-aura-light relative overflow-hidden border-b border-border/70 py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Primary Editorial Bento Tile */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border bg-card/90 p-6 shadow-sm sm:p-10 lg:col-span-7 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-jaggery/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-roseberry/12 blur-3xl"
            />

            <div className="relative space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {brand.established} · {brand.neighbourhood}
              </p>

              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                {hero.headlinePrefix}{" "}
                <span className="gradient-text-warm italic font-semibold">
                  {hero.headlineGradient}
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {hero.subtitle}
              </p>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3 pt-4 sm:mt-10">
              <button
                type="button"
                onClick={onJumpToOrder}
                className="gradient-bg-warm inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-jaggery/60 hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right Bento Stack: Hero Photography + 2 Live Status Tiles */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2 lg:gap-5">
            <div className="relative min-h-[280px] overflow-hidden rounded-[2rem] border border-border bg-surface sm:col-span-2 sm:min-h-[340px]">
              <Image
                src={hero.heroImage}
                alt={hero.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">
                    Bandra Counter · Fresh Daily
                  </p>
                  <p className="font-display text-lg font-medium">
                    Laminated by dawn, pulled warm.
                  </p>
                </div>
              </div>
            </div>

            {/* Live Oven Clock Tile */}
            <a
              href="#fresh-bakes"
              className="group flex flex-col justify-between rounded-[1.75rem] border border-border bg-surface/90 p-5 transition-colors hover:border-jaggery/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-cinnamon">
                  {hero.ovenStatusTile.label}
                </span>
                <Flame
                  className="h-4 w-4 text-jaggery transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="font-mono text-xs font-semibold text-ink">
                  <Clock
                    className="mr-1.5 inline h-3.5 w-3.5 text-jaggery"
                    aria-hidden="true"
                  />
                  {hero.ovenStatusTile.nextPullTime}
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-ink">
                  {hero.ovenStatusTile.nextPullTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {hero.ovenStatusTile.detail}
                </p>
              </div>
            </a>

            {/* Estate Coffee Roast Tile */}
            <a
              href="#menu"
              className="group flex flex-col justify-between rounded-[1.75rem] border border-border bg-card p-5 transition-colors hover:border-roseberry/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-cinnamon"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-roseberry">
                  {hero.roasteryTile.label}
                </span>
                <Coffee
                  className="h-4 w-4 text-roseberry transition-transform group-hover:scale-110"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="font-display text-lg font-semibold leading-snug text-ink">
                  {hero.roasteryTile.roastName}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {hero.roasteryTile.tastingNotes}
                </p>
                <p className="mt-3 font-mono text-sm font-semibold text-ink">
                  {formatInr(hero.roasteryTile.priceInr)} · V60 Carafe
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
