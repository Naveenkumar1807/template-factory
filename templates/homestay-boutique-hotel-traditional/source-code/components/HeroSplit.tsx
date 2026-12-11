import Image from "next/image";
import { ArrowDownRight, CalendarCheck2 } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSplit() {
  const { hero, brand } = siteConfig;

  return (
    <section
      aria-label="Introduction"
      className="relative border-b border-hairline bg-canvas"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left 44% Editorial Storytelling Rail */}
        <div className="chuna-grain flex flex-col justify-between border-b border-hairline px-4 py-12 sm:px-8 sm:py-16 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
              {hero.chapterMark}
            </p>
            <div className="mt-4 h-px w-16 bg-brass/70" aria-hidden="true" />

            <h1 className="mt-8 font-display text-4xl font-normal leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
              {hero.headline}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {hero.lead}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2.5 bg-indigo px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-sindoor"
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                {hero.primaryCta}
              </a>
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 border border-hairline bg-surface/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:border-brass hover:text-brass"
              >
                {hero.secondaryCta}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-hairline pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {brand.established} · {brand.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {hero.architecturalNote}
            </p>
          </div>
        </div>

        {/* Right 56% Edge-to-Edge Architectural Courtyard Plate */}
        <div className="relative flex flex-col justify-between bg-surface lg:col-span-7">
          <div className="relative min-h-[340px] flex-1 sm:min-h-[460px] lg:min-h-[600px]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-surface px-4 py-3.5 sm:px-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
              {hero.plateCaption}
            </span>
            <span className="font-display text-sm italic text-muted">
              {brand.tagline}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
