import Image from "next/image";
import { ArrowDownRight, Aperture } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const { hero, brand } = siteConfig;

  return (
    <section className="relative border-b border-gallery-border pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss top index rule */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-gallery-border pb-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-muted">
            {hero.indexLabel}
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-gallery-muted">
            {brand.coordinateLabel}
          </p>
        </div>

        {/* Asymmetric 12-column Swiss Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Left 7 Columns: Editorial Typography */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-gallery-text sm:text-6xl lg:text-[4.6rem]">
              <span className="block">{hero.headlineLines[0]}</span>
              <span className="gradient-prism-text block">{hero.headlineLines[1]}</span>
              <span className="block">{hero.headlineLines[2]}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-gallery-muted sm:text-lg">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#archive"
                className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-gallery-indigo via-gallery-violet to-gallery-amber px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
              >
                <span>{hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#booking"
                className="inline-flex items-center gap-2 border border-gallery-border bg-gallery-surface px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-gallery-text transition-colors hover:border-gallery-indigo focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
              >
                {hero.secondaryCta}
              </a>
            </div>

            <div className="mt-10 flex items-center gap-2.5 border-t border-gallery-border pt-4">
              <Aperture className="h-4 w-4 shrink-0 text-gallery-amber" />
              <p className="font-mono text-xs tracking-[0.06em] text-gallery-muted">
                {hero.availabilityNote}
              </p>
            </div>
          </div>

          {/* Right 5 Columns: Staggered Dual-Frame Exhibition Stack */}
          <div className="relative lg:col-span-5">
            <div className="gradient-prism-border relative bg-gallery-surface p-2.5">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-gallery-elevated">
                <Image
                  src={hero.primaryFrame.image}
                  alt={hero.primaryFrame.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/90">
                    {hero.primaryFrame.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-amber-300/90">
                    {hero.primaryFrame.exif}
                  </p>
                </div>
              </div>
            </div>

            {/* Overlapping Secondary Wide Plate */}
            <div className="mt-4 border border-gallery-border bg-gallery-elevated p-2 shadow-xl sm:ml-auto sm:-mt-16 sm:w-4/5 lg:-ml-12 lg:w-[85%]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={hero.secondaryFrame.image}
                  alt={hero.secondaryFrame.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 35vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-gallery-text">
                  {hero.secondaryFrame.title}
                </span>
                <span className="font-mono text-[10px] text-gallery-muted">
                  {hero.secondaryFrame.exif}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
