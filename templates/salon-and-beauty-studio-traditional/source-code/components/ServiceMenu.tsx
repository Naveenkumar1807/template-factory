"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatInr } from "@/lib/theme";
import { Reveal } from "@/components/Reveal";

interface ServiceMenuProps {
  onSelectService: (serviceName: string) => void;
}

export function ServiceMenu({ onSelectService }: ServiceMenuProps) {
  const { serviceMenu } = siteConfig;
  const [activeCategoryId, setActiveCategoryId] = useState(
    serviceMenu.categories[0]?.id ?? "hair"
  );

  const activeCategory =
    serviceMenu.categories.find((c) => c.id === activeCategoryId) ??
    serviceMenu.categories[0];

  const handleBookClick = (serviceName: string) => {
    onSelectService(serviceName);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-accent mb-3">
              {serviceMenu.eyebrow}
            </p>
            <h2
              id="services-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
            >
              {serviceMenu.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {serviceMenu.subtitle}
            </p>
          </div>

          {/* Category Tab Bar */}
          <div
            role="tablist"
            aria-label="Salon Service Categories"
            className="mt-10 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2"
          >
            {serviceMenu.categories.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  id={`tab-${category.id}`}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "bg-accent text-accentInk shadow-sm"
                      : "bg-surface text-ink hover:bg-border/60"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div
            role="tabpanel"
            id={`panel-${activeCategory.id}`}
            aria-labelledby={`tab-${activeCategory.id}`}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Large Rounded Category Imagery */}
            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-surface shadow-sm">
                <Image
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="font-display italic text-lg sm:text-xl text-muted leading-relaxed">
                {activeCategory.editorialIntro}
              </p>
            </div>

            {/* Services: Mobile Horizontal Slider + Desktop Editorial Stack */}
            <div className="lg:col-span-7">
              <div className="flex md:block gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 md:pb-0 md:space-y-4">
                {activeCategory.items.map((item) => (
                  <article
                    key={item.id}
                    className="min-w-[84%] sm:min-w-[65%] md:min-w-0 snap-start rounded-2xl bg-card p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                  >
                    <div className="space-y-2 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-semibold text-ink">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <span className="px-2.5 py-0.5 rounded-full bg-surface text-accent text-xs font-semibold">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        {item.description}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted pt-1">
                        <Clock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>{item.duration}</span>
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
                      <span className="font-display text-2xl font-semibold tabular-nums text-ink">
                        {formatInr(item.priceInr)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBookClick(item.name)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface text-ink text-sm font-medium hover:bg-accent hover:text-accentInk transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>Reserve</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted md:hidden">
                Swipe horizontally to browse rituals in {activeCategory.label}.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
