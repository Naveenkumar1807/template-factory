"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/site.config";

gsap.registerPlugin(ScrollTrigger);

export function GalleryRow() {
  const { gallery } = siteConfig;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-gallery-card]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="border-t border-[#F5EFE6]/10 bg-[#14110F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A227]">
              {gallery.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
              {gallery.heading}
            </h2>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F5EFE6]/70">
            Race Course Road · Coimbatore
          </p>
        </div>

        {/* 4 Photos in a Row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.photos.map((photo, idx) => (
            <figure
              key={photo.id}
              data-gallery-card
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#F5EFE6]/15 bg-[#0C0A09]"
            >
              <Image
                src={photo.image}
                alt={photo.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/90 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#F5EFE6]">
                <span>{photo.caption}</span>
                <span className="text-[#E85D2A]">0{idx + 1}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
