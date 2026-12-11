"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/site.config";

gsap.registerPlugin(ScrollTrigger);

export function HorizontalStorySection() {
  const { horizontalStory } = siteConfig;
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - section.clientWidth);

      const scrollTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${getDistance() + 320}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      const images = track.querySelectorAll<HTMLElement>("[data-panel-photo]");
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -7, scale: 1.12 },
          {
            xPercent: 7,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: scrollTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="elements"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#0C0A09] py-16 sm:py-20"
    >
      <div className="mx-auto mb-8 w-full max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A227]">
              {horizontalStory.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] sm:text-5xl">
              {horizontalStory.heading}
            </h2>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F5EFE6]/70">
            Scroll to explore 01 → 04
          </p>
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-[#F5EFE6]/15">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#E85D2A] to-[#C9A227]"
          />
        </div>
      </div>

      {/* Horizontal Pinned Track */}
      <div
        ref={trackRef}
        className="flex flex-nowrap items-stretch gap-5 px-4 sm:gap-8 sm:px-8 lg:px-16"
      >
        {horizontalStory.chapters.map((chapter) => (
          <article
            key={chapter.number}
            className="relative flex w-[86vw] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#F5EFE6]/15 bg-[#14110F] shadow-2xl sm:w-[74vw] lg:w-[62vw]"
          >
            <div className="relative h-[42vh] min-h-[260px] overflow-hidden sm:h-[48vh]">
              <div data-panel-photo className="absolute inset-0">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 768px) 86vw, 62vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-[#14110F]/25 to-transparent"
              />
              <span className="absolute left-5 top-4 font-display text-6xl font-bold leading-none text-[#F5EFE6]/90 drop-shadow-md sm:left-8 sm:top-6 sm:text-8xl">
                {chapter.number}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E85D2A]">
                  Chapter {chapter.number}
                </p>
                <h3 className="mt-1 font-display text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
                  {chapter.title}
                </h3>
              </div>
              <div className="max-w-md space-y-1.5 text-sm leading-relaxed text-[#F5EFE6]/90 sm:text-base">
                <p>{chapter.line1}</p>
                <p className="text-[#F5EFE6]/70">{chapter.line2}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
