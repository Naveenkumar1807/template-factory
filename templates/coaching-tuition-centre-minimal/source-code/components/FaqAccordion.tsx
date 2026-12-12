"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqAccordion() {
  const { faqSection } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(
    faqSection.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {faqSection.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]"
            >
              {faqSection.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {faqSection.subtitle}
            </p>
          </Reveal>

          <Reveal delayMs={60} className="lg:col-span-8">
            <div className="space-y-4">
              {faqSection.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl bg-surface ring-1 ring-rule/60"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-alt/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                    >
                      <span className="font-serif text-lg font-medium text-ink sm:text-xl">
                        {item.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas text-muted ring-1 ring-rule/60">
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-accent" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="border-t border-rule/60 px-6 py-5 text-base leading-relaxed text-muted"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
