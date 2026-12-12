import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { processSection } = siteConfig;

  return (
    <section
      id="process"
      className="border-y border-gallery-border/70 bg-gallery-surface/40 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left 5 Columns: Swiss Heading + Studio Craft Still-Life */}
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-gallery-text sm:text-5xl">
                {processSection.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-gallery-muted sm:text-lg">
                {processSection.subheading}
              </p>

              <figure className="mt-8 overflow-hidden rounded-3xl bg-gallery-surface shadow-lg">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={processSection.image}
                    alt={processSection.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-sm font-medium text-gallery-muted">
                  {processSection.imageCaption}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Right 7 Columns: 4 Numbered Workflow Steps */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-gallery-border border-y border-gallery-border">
              {processSection.steps.map((item, idx) => (
                <Reveal key={item.step} delayMs={idx * 70}>
                  <div className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-baseline sm:py-8">
                    <span className="font-display text-2xl font-bold text-gallery-indigo sm:col-span-2 sm:text-3xl">
                      {item.step}
                    </span>

                    <div className="sm:col-span-10">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-gallery-text sm:text-2xl">
                          {item.title}
                        </h3>
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gallery-indigo">
                          {item.highlight}
                        </span>
                      </div>
                      <p className="mt-2.5 text-base leading-relaxed text-gallery-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
