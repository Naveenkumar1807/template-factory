import Image from "next/image";
import { siteConfig } from "@/site.config";

export function AboutSection() {
  const { aboutSection } = siteConfig;

  return (
    <section id="practice" className="border-b border-gallery-border py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: Darkroom Still-Life Frame & Kit Inventory */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-indigo">
              {aboutSection.indexLabel}
            </p>

            <div className="gradient-prism-border mt-4 bg-gallery-surface p-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gallery-elevated">
                <Image
                  src={aboutSection.image}
                  alt={aboutSection.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="pt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-muted">
                {aboutSection.imageCaption}
              </p>
            </div>

            <div className="mt-6 border border-gallery-border bg-gallery-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gallery-amber">
                CAMERA & OPTICAL INVENTORY
              </p>
              <ul className="mt-3 space-y-2">
                {aboutSection.kitList.map((kit) => (
                  <li
                    key={kit}
                    className="border-b border-gallery-border/60 pb-2 font-mono text-xs text-gallery-text last:border-b-0 last:pb-0"
                  >
                    {kit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 7 Columns: Narrative & Numbered Pillars */}
          <div className="lg:col-span-7 lg:pl-6">
            <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-gallery-text sm:text-5xl">
              {aboutSection.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-gallery-muted sm:text-lg">
              {aboutSection.narrative.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 divide-y divide-gallery-border border-y border-gallery-border">
              {aboutSection.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs font-medium tracking-[0.18em] text-gallery-amber sm:col-span-2">
                    /{pillar.index}
                  </span>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-gallery-text">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gallery-indigo">
                        {pillar.spec}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gallery-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
