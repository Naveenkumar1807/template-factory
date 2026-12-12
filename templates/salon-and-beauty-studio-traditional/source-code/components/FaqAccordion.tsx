"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqAccordion() {
  const { faq } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(
    faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-canvas py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold tracking-wide text-accent mb-3">
                {faq.eyebrow}
              </p>
              <h2
                id="faq-title"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
              >
                {faq.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                {faq.subtitle}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {faq.items.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-btn-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-surface/75 overflow-hidden transition-colors"
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
                      >
                        <span className="font-display text-lg sm:text-xl font-semibold text-ink">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-6 pb-6 pt-1 text-base text-muted leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
