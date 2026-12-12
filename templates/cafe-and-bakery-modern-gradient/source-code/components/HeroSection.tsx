import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";

interface HeroSectionProps {
  onJumpToOrder: () => void;
}

export function HeroSection({ onJumpToOrder }: HeroSectionProps) {
  const { hero } = siteConfig;

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[560px] w-full items-center overflow-hidden bg-[#1A100B] py-24 sm:min-h-[620px] lg:min-h-[680px] lg:py-32"
    >
      <Image
        src={hero.heroImage}
        alt={hero.heroImageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Full-width warm espresso & caramelised jaggery atmospheric gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#140B07]/90 via-[#1E120C]/72 to-[#140B07]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(217,119,36,0.28),transparent_55%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF3EB] sm:text-6xl lg:text-[4.25rem]">
            {hero.headlinePrefix}{" "}
            <span className="gradient-text-warm italic font-semibold">
              {hero.headlineGradient}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EADFD5] sm:text-xl sm:leading-relaxed">
            {hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJumpToOrder}
              className="gradient-bg-warm inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-base font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF3EB]/35 bg-[#1E1410]/45 px-7 py-4 text-base font-semibold text-[#FAF3EB] backdrop-blur-sm transition-colors hover:border-jaggery hover:bg-[#1E1410]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
