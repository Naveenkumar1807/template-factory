import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ChefStory() {
  const { chefStory } = siteConfig;

  return (
    <section
      id="chef"
      className="border-b border-line bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-card shadow-xl">
              <Image
                src={chefStory.image}
                alt={chefStory.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/15 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 border-t border-[#F5F0E8]/25 pt-4">
                <p className="font-display text-2xl text-[#F5F0E8]">
                  {chefStory.chefName}
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-ember">
                  {chefStory.chefTitle}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
              {chefStory.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              {chefStory.heading}
            </h2>

            <blockquote className="mt-8 border-l-2 border-ember pl-6 font-display text-2xl italic leading-relaxed text-ink sm:text-3xl">
              &ldquo;{chefStory.quote}&rdquo;
            </blockquote>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {chefStory.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <p className="mt-8 border-t border-line pt-5 text-sm font-medium text-ink">
              {chefStory.signatureNote}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
