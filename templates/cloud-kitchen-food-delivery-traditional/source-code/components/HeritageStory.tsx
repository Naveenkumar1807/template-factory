import Image from "next/image";
import { siteConfig } from "@/site.config";

export function HeritageStory() {
  return (
    <section id="story" className="border-b border-hairline bg-surface/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Essay & Photo Plate */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
              {siteConfig.story.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              {siteConfig.story.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {siteConfig.story.lead}
            </p>

            <div className="mt-6 border border-hairline bg-card p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <Image
                  src={siteConfig.story.image}
                  alt={siteConfig.story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Numbered Craft Pillars & Pull Quote */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="divide-y divide-hairline border-y border-hairline">
              {siteConfig.story.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-sm font-bold text-brass sm:col-span-2">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-bold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-crimson pl-5">
              <p className="font-display text-xl italic leading-relaxed text-ink">
                {siteConfig.story.chefQuote}
              </p>
              <footer className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">
                — {siteConfig.story.chefName}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
