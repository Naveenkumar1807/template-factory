import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-hairline bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Intro & Rounded Copper Handi Photography */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crimson">
              {siteConfig.processSection.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {siteConfig.processSection.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.processSection.lead}
            </p>

            <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-3xl bg-surface shadow-md">
              <Image
                src={siteConfig.processSection.image}
                alt={siteConfig.processSection.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Right 4 Numbered Craft Steps & Chef Quote */}
          <Reveal delayMs={100} className="lg:col-span-7 lg:pl-8">
            <div className="divide-y divide-hairline border-y border-hairline">
              {siteConfig.processSection.steps.map((step) => (
                <div
                  key={step.number}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-display text-3xl font-bold tabular-nums text-crimson sm:col-span-2">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="mt-10 border-l-2 border-crimson pl-6">
              <p className="font-display text-2xl italic leading-relaxed text-ink">
                {siteConfig.processSection.chefQuote}
              </p>
              <footer className="mt-3 text-sm font-semibold text-muted">
                — {siteConfig.processSection.chefName}
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
