import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative pb-10 pt-6 sm:pb-14 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="indigo-ring-card relative overflow-hidden rounded-[2rem] bg-[#0A0B0E] shadow-2xl sm:rounded-[2.75rem]">
          <div className="relative min-h-[540px] lg:min-h-[650px]">
            {/* Full-width atmospheric editorial image stage */}
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />

            {/* Gradient atmospheric scrim for readable Swiss typography */}
            <div
              aria-hidden="true"
              className="hero-scrim pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(129,140,248,0.22),transparent_56%)]"
            />

            {/* Asymmetric Swiss Editorial Content */}
            <div className="relative z-10 grid min-h-[540px] grid-cols-1 items-end p-6 sm:p-12 lg:min-h-[650px] lg:grid-cols-12 lg:items-center lg:p-16">
              <div className="lg:col-span-7">
                <h1 className="font-display text-[2.65rem] font-extrabold leading-[0.96] tracking-tight text-[#F4F2EE] sm:text-6xl lg:text-[4.75rem]">
                  {hero.headline}{" "}
                  <span className="text-[#818CF8]">{hero.highlightWord}</span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E0DB] sm:text-lg">
                  {hero.subheadline}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                  <a
                    href="#archive"
                    className="indigo-btn inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:scale-[1.02] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
                  >
                    <span>{hero.primaryCta}</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#booking"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/35 px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F2EE] backdrop-blur-md transition hover:border-[#818CF8] hover:bg-black/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
                  >
                    <span>{hero.secondaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
