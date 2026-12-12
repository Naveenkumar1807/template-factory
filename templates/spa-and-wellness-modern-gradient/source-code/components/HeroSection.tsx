import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden aurora-canvas pb-10 pt-6 sm:pb-14 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="hero-stage relative overflow-hidden rounded-[2rem] border hairline shadow-2xl sm:rounded-[2.75rem]">
          <div className="relative min-h-[520px] lg:min-h-[640px]">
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

            <div
              aria-hidden="true"
              className="hero-scrim pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 flex min-h-[520px] flex-col justify-center p-6 sm:p-12 lg:min-h-[640px] lg:p-16">
              <div className="max-w-xl lg:max-w-2xl">
                <h1 className="font-serif text-[2.85rem] font-normal leading-[0.98] tracking-[-0.02em] text-[var(--color-text)] sm:text-6xl lg:text-[5rem]">
                  {hero.headline}{" "}
                  <span className="italic text-[var(--color-primary)]">
                    {hero.highlightText}
                  </span>
                </h1>

                <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--color-text)] sm:text-lg">
                  {hero.description}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                  <a
                    href="#visit"
                    className="btn-terracotta inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.02] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>{hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#treatments"
                    className="glass-card inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>{hero.secondaryCta}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
