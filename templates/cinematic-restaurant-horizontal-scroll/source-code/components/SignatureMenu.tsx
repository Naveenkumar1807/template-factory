"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/site.config";
import { formatRs } from "@/lib/format";

gsap.registerPlugin(ScrollTrigger);

export function SignatureMenu() {
  const { signatureMenu } = siteConfig;
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-menu-fade]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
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
      id="menu"
      ref={sectionRef}
      className="border-t border-[#F5EFE6]/10 bg-[#14110F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5EFE6]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A227]">
              {signatureMenu.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-[#F5EFE6] sm:text-6xl">
              {signatureMenu.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#F5EFE6]/75 sm:text-base">
            {signatureMenu.subheading}
          </p>
        </div>

        {/* 6 Signature Fire Dishes */}
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {signatureMenu.dishes.map((dish) => (
            <article
              key={dish.id}
              data-menu-fade
              className="group flex flex-col border-b border-[#F5EFE6]/15 pb-7"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0C0A09]">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C0A09]/75 via-transparent to-transparent"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-[#C9A227]/35 bg-[#0C0A09]/85 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#C9A227] backdrop-blur-md">
                  {dish.course}
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold leading-snug text-[#F5EFE6] transition group-hover:text-[#E85D2A]">
                  {dish.name}
                </h3>
                <span className="shrink-0 font-display text-xl font-semibold text-[#E85D2A]">
                  {formatRs(dish.priceRs)}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#F5EFE6]/75">
                {dish.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
