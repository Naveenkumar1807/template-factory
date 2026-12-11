"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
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
      className="border-b border-border bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">
              {serviceMenu.sectionIndex}
            </span>
            <span className="h-[1px] w-10 bg-border" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              {serviceMenu.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-border">
            <div className="lg:col-span-6">
              <h2
                id="services-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-ink"
              >
                {serviceMenu.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {serviceMenu.subtitle}
              </p>
            </div>
          </div>

          {/* Category Tab Bar */}
          <div
            role="tablist"
            aria-label="Salon Service Categories"
            className="flex flex-wrap gap-2 sm:gap-3 py-6 border-b border-border"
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
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "bg-ink text-canvas border-ink"
                      : "bg-surface/60 text-ink border-border hover:border-ink/50"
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
            className="pt-8"
          >
            <p className="font-display italic text-lg sm:text-xl text-muted max-w-3xl mb-8">
              {activeCategory.editorialIntro}
            </p>

            <div className="divide-y divide-border border-t border-b border-border">
              {activeCategory.items.map((item, idx) => (
                <article
                  key={item.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start group hover:bg-surface/40 px-2 sm:px-4 transition-colors"
                >
                  <div className="md:col-span-1 font-mono text-xs text-muted pt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="md:col-span-6 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border border-secondary/60 text-secondary">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="md:col-span-2 flex md:justify-end items-center pt-0.5">
                    <span className="font-mono text-xs tracking-wider uppercase text-muted">
                      {item.duration}
                    </span>
                  </div>

                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 pt-0.5">
                    <span className="font-mono text-lg font-semibold tabular-nums text-ink">
                      {formatInr(item.priceInr)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleBookClick(item.name)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-border text-[11px] font-mono uppercase tracking-[0.14em] text-ink hover:bg-accent hover:text-accentInk hover:border-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Select</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
