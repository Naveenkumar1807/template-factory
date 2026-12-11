import Image from "next/image";
import { siteConfig } from "@/site.config";

export function PhilosophySection() {
  const { philosophy } = siteConfig;

  return (
    <section
      id="philosophy"
      className="border-b hairline bg-[var(--color-surface-cream)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Storytelling Anchor Column */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              03 / {philosophy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.04] tracking-tight text-[var(--color-text)] sm:text-5xl">
              {philosophy.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {philosophy.description}
            </p>

            <figure className="relative mt-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] opacity-65 blur-2xl aurora-canvas"
              />
              <div className="relative overflow-hidden rounded-[2rem] border hairline bg-[var(--color-surface)] p-2.5 shadow-xl">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={philosophy.image}
                    alt={philosophy.imageAlt}
                    width={800}
                    height={800}
                    className="aspect-square h-auto w-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                <span>FIG. 02 — APOTHECARY STILL LIFE</span>
                <span>KERALA · KANNAUJ · KASHMIR</span>
              </figcaption>
            </figure>
          </div>

          {/* Scrolling Glassmorphic Chapters */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {philosophy.pillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="glass-card aurora-canvas rounded-[2rem] p-6 transition duration-300 hover:border-[var(--color-primary)] sm:p-10"
              >
                <div className="grid gap-4 sm:grid-cols-12 sm:items-start">
                  <div className="sm:col-span-3">
                    <span className="font-mono text-3xl text-[var(--color-primary)] sm:text-4xl">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-serif text-3xl font-normal text-[var(--color-text)] sm:text-4xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                      {pillar.description}
                    </p>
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
