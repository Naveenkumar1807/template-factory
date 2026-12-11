"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/site.config";

gsap.registerPlugin(ScrollTrigger);

export function ChefStory() {
  const { chefStory } = siteConfig;
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        "[data-chef-reveal]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chef"
      ref={sectionRef}
      className="border-t border-[#F5EFE6]/10 bg-[#0C0A09] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo Left with Subtle Scroll Parallax */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#F5EFE6]/15 bg-[#14110F] shadow-2xl">
              <div ref={photoRef} className="absolute -inset-6">
                <Image
                  src={chefStory.image}
                  alt={chefStory.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0A09]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5 border-t border-[#F5EFE6]/25 pt-3">
                <p className="font-display text-xl text-[#F5EFE6]">
                  {chefStory.chefName}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C9A227]">
                  {chefStory.chefTitle}
                </p>
              </div>
            </div>
          </div>

          {/* Story Text Right with Fade-Up Reveal on Scroll */}
          <div className="lg:col-span-7">
            <p
              data-chef-reveal
              className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E85D2A]"
            >
              {chefStory.eyebrow}
            </p>

            <h2
              data-chef-reveal
              className="mt-4 font-display text-4xl font-semibold leading-tight text-[#F5EFE6] sm:text-5xl lg:text-6xl"
            >
              {chefStory.heading}
            </h2>

            <blockquote
              data-chef-reveal
              className="mt-7 border-l-2 border-[#C9A227] pl-6 font-display text-2xl italic leading-relaxed text-[#F5EFE6]/95 sm:text-3xl"
            >
              &ldquo;{chefStory.quote}&rdquo;
            </blockquote>

            <div
              data-chef-reveal
              className="mt-7 space-y-4 text-base leading-relaxed text-[#F5EFE6]/80"
            >
              {chefStory.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <p
              data-chef-reveal
              className="mt-8 border-t border-[#F5EFE6]/15 pt-5 text-xs font-medium uppercase tracking-[0.22em] text-[#C9A227]"
            >
              {chefStory.signatureNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
