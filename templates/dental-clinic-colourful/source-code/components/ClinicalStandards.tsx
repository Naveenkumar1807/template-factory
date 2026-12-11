import React from "react";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { accentBadgeClasses, accentBorderTopClasses } from "@/lib/theme";
import { RevealBlock } from "@/components/ScrollReveal";

export function ClinicalStandards() {
  const items = siteConfig.standards.items;
  const colSpans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];

  return (
    <section
      id="standards"
      className="border-b border-border bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-coral">
                Section {siteConfig.standards.sectionIndex} · Studio Craft
              </span>
              <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                {siteConfig.standards.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.standards.subheading}
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {items.map((block, index) => (
            <RevealBlock
              key={block.id}
              delayMs={index * 70}
              className={colSpans[index] ?? "lg:col-span-6"}
            >
              <article
                className={`flex h-full flex-col justify-between overflow-hidden border border-t-4 border-border bg-card ${accentBorderTopClasses[block.accent]}`}
              >
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${accentBadgeClasses[block.accent]}`}
                    >
                      {block.badge}
                    </span>
                    <span className="font-mono text-xs font-semibold text-ink">
                      {block.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl text-ink">
                    {block.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {block.description}
                  </p>
                </div>

                <div className="relative aspect-[16/9] w-full border-t border-border bg-surface">
                  <Image
                    src={block.image}
                    alt={block.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
