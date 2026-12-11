import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function Hero() {
  const { hero, treatments } = siteConfig;
  const marqueeNames = treatments.items.map((t) => t.title);

  return (
    <section className="relative overflow-hidden aurora-canvas pt-5 pb-10 sm:pt-8 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Cinematic Full-Bleed Atmospheric Stage */}
        <div className="hero-stage relative overflow-hidden rounded-[1.75rem] border hairline shadow-2xl sm:rounded-[2.75rem]">
          <div className="relative min-h-[540px] lg:min-h-[640px]">
            {/* Full-bleed Photo with Smooth Horizontal Fade Mask on Desktop */}
            <div className="hero-photo-mask absolute inset-0 lg:left-[26%]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 74vw"
                className="object-cover object-center"
              />
            </div>

            {/* Smooth Multi-Stop Scrim Guaranteeing Left-Side Fade & Headline Contrast */}
            <div
              aria-hidden="true"
              className="hero-scrim pointer-events-none absolute inset-0"
            />

            {/* Hero Editorial Content */}
            <div className="relative z-10 flex min-h-[540px] flex-col justify-between p-5 sm:p-10 lg:min-h-[640px] lg:p-14">
              <div className="max-w-xl lg:max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-primary)]">
                  {hero.eyebrow}
                </p>

                <h1 className="mt-4 font-serif text-[2.65rem] font-normal leading-[0.98] tracking-[-0.02em] text-[var(--color-text)] sm:mt-5 sm:text-6xl lg:text-[4.85rem]">
                  {hero.headline}{" "}
                  <span className="italic text-[var(--color-primary)]">
                    {hero.highlightText}
                  </span>
                </h1>

                <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
                  {hero.description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-terracotta inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.02] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>{hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#treatments"
                    className="glass-card inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>{hero.secondaryCta}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Frosted Glass Sensory Index Dock */}
              <div className="mt-8 grid gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
                {hero.trustStrip.map((item, idx) => (
                  <div
                    key={item}
                    className="glass-card flex items-baseline gap-2.5 rounded-2xl px-4 py-3"
                  >
                    <span className="font-mono text-xs font-medium text-[var(--color-primary)]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[var(--color-text)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Kinetic Editorial Marquee */}
      <div className="mt-8 overflow-hidden border-y hairline bg-[var(--color-surface)] py-4 sm:mt-10">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...marqueeNames, ...marqueeNames].map((title, idx) => (
            <span
              key={`${title}-${idx}`}
              className="inline-flex items-center gap-8"
            >
              <span className="font-serif text-xl italic text-[var(--color-text)] sm:text-2xl">
                {title}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
