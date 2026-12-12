"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import type { EnquiryContext } from "./WhatsAppModal";

interface HeroSectionProps {
  onOpenEnquiry: (ctx: EnquiryContext) => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const { hero } = siteConfig;

  return (
    <section
      id="top"
      className="relative flex min-h-[78vh] w-full items-end overflow-hidden bg-[#0D0B0C] lg:min-h-[86vh] lg:items-center"
    >
      {/* Full-width atmospheric studio photography */}
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Editorial obsidian gradient scrim for crisp contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D0B0C]/95 via-[#0D0B0C]/65 to-[#0D0B0C]/35 lg:bg-gradient-to-r lg:from-[#0D0B0C]/92 lg:via-[#0D0B0C]/62 lg:to-[#0D0B0C]/20"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-[#F5EFEA] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            <span className="block">{hero.headline}</span>
            <span className="mt-1 block italic font-normal text-[#D4A373]">
              {hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E3DBD4] sm:text-lg lg:text-xl">
            {hero.subline}
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A373] px-7 py-3.5 text-sm font-semibold text-[#0D0B0C] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 sm:text-base"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() =>
                onOpenEnquiry({
                  title: `${siteConfig.brand.name} — Archive Enquiry`,
                  prefillMessage: siteConfig.contact.defaultWhatsappMessage,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5EFEA]/40 bg-[#0D0B0C]/45 px-7 py-3.5 text-sm font-semibold text-[#F5EFEA] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A373] hover:text-[#D4A373] sm:text-base"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{hero.secondaryCta.label}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
