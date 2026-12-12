import Image from "next/image";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";

export function HeroSection() {
  const whatsappQuickHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.defaultWhatsappMessage
  )}`;

  return (
    <section className="relative flex min-h-[78vh] w-full items-end overflow-hidden bg-ink text-white sm:min-h-[82vh]">
      {/* Full-width atmospheric hero stage */}
      <Image
        src={siteConfig.hero.image}
        alt={siteConfig.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Editorial gradient scrim for crisp contrast in both light and dark modes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#130F0D]/95 via-[#130F0D]/60 to-[#130F0D]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#130F0D]/80 via-[#130F0D]/35 to-transparent"
      />

      {/* Clean typographic foreground: 1 Playfair H1, 1 sub-line, max 2 CTAs */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-xl">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-crimson px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappQuickHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/35 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#1F1612] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>{siteConfig.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
