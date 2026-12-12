import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      aria-label="Introduction"
      className="chuna-grain relative overflow-hidden bg-canvas pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Storytelling Column */}
        <div className="lg:col-span-5">
          <h1 className="font-display text-4xl font-normal leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {hero.lead}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-indigo px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teak"
            >
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#rooms"
              className="inline-flex items-center rounded-full border border-hairline bg-surface/80 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-indigo hover:text-indigo"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Right Full-Stage Architectural Photography */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-surface shadow-sm sm:aspect-[16/10] lg:aspect-[15/11]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
