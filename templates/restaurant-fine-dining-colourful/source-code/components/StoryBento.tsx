import Image from "next/image";
import { siteConfig, type StoryHighlight } from "@/site.config";

const TILE_ACCENT: Record<StoryHighlight["accent"], string> = {
  terracotta: "border-t-4 border-t-terracotta",
  cobalt: "border-t-4 border-t-cobalt",
  kokum: "border-t-4 border-t-kokum",
  jade: "border-t-4 border-t-jade",
};

const CODE_COLOR: Record<StoryHighlight["accent"], string> = {
  terracotta: "text-terracotta",
  cobalt: "text-cobalt",
  kokum: "text-kokum",
  jade: "text-jade",
};

export default function StoryBento() {
  const { storySection, storyHighlights } = siteConfig;

  return (
    <section id="story" className="border-b border-hairline bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <div className="mb-2 flex items-center gap-3">
            <span className="inline-block h-2 w-6 bg-cobalt" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {storySection.indexLabel}
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {storySection.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {storySection.subtitle}
          </p>
        </div>

        {/* Asymmetric Swiss 7/5 Mosaic */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden border border-hairline bg-card lg:col-span-7">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={storySection.featureImage}
                alt={storySection.featureImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="border-t border-hairline bg-card p-5 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                  Sunlit Courtyard & Main Room
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-ink">
                  62 Covers · Private Alcove for 18
                </p>
              </div>
              <a
                href="#reserve"
                className="mt-3 inline-flex items-center border border-ink/25 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-terracotta hover:text-terracotta sm:mt-0"
              >
                Inquire Private Dining
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            {storyHighlights.map((block) => (
              <article
                key={block.code}
                className={`flex flex-1 flex-col justify-between border border-hairline bg-card p-6 ${TILE_ACCENT[block.accent]}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-semibold uppercase tracking-[0.2em] ${CODE_COLOR[block.accent]}`}
                    >
                      {block.code} · {block.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {block.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-hairline pt-3 font-mono text-xs text-ink">
                  {block.stat}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
