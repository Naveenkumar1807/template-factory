"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { hero } = siteConfig;
  const heroRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll("[data-hero-reveal]"),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: "power3.out",
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const words = hero.headline.split(" ");
  const lastWord = words.pop() ?? "";
  const leadingWords = words.join(" ");

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-end overflow-hidden bg-[#0C0A09] pt-28 pb-14 sm:pb-20"
    >
      {/* Full-Screen Moody Food Background with Slow Zoom & Scroll Parallax */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-center opacity-75"
        />
      </div>

      {/* Cinematic Ember & Obsidian Vignette (No purple/blue) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0A09] via-[#0C0A09]/55 to-[#0C0A09]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ember-glow"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8"
      >
        <p
          data-hero-reveal
          className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A227]"
        >
          {hero.locationLabel}
        </p>

        <h1
          data-hero-reveal
          className="mt-4 font-display text-[3.4rem] font-semibold leading-[0.95] tracking-[0.02em] text-[#F5EFE6] sm:text-7xl lg:text-[7rem]"
        >
          {leadingWords}{" "}
          <span className="bg-gradient-to-r from-[#E85D2A] to-[#C9A227] bg-clip-text italic text-transparent">
            {lastWord}
          </span>
        </h1>

        <div
          data-hero-reveal
          className="mt-8 flex flex-col justify-between gap-7 border-t border-[#F5EFE6]/20 pt-8 lg:flex-row lg:items-end"
        >
          <p className="max-w-xl text-base leading-relaxed text-[#F5EFE6]/85 sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={hero.ctaHref}
              className="btn-ember group inline-flex items-center gap-3 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227]"
            >
              <span>{hero.ctaLabel}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0C0A09]/15 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <a
              href={hero.secondaryCtaHref}
              className="btn-ghost-warm group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D2A]"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDownRight
                className="h-4 w-4 text-[#C9A227] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
