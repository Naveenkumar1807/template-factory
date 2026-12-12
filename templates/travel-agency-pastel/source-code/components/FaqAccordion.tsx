"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(
    siteConfig.faqSection.items[0]?.id ?? null,
  );

  return (
    <section
      id="faq"
      className="border-y border-border bg-surface/65 py-24 lg:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-left">
            <h2
              id="faq-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {siteConfig.faqSection.heading}
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              {siteConfig.faqSection.subline}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-4">
          {siteConfig.faqSection.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <Reveal key={item.id} delayMs={idx * 50}>
                <div className="overflow-hidden rounded-3xl border border-border bg-card">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-medium text-ink transition-colors hover:bg-surface/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-8 sm:py-6 sm:text-xl"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="border-t border-border/70 px-6 py-5 text-base leading-relaxed text-muted sm:px-8"
                  >
                    {item.answer}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
