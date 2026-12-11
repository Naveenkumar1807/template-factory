"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FaqSection() {
  const { faqSection } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(
    faqSection.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-rule bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {faqSection.index}
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              {faqSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {faqSection.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delayMs={60} className="lg:col-span-8">
            <div className="divide-y divide-rule border border-rule bg-canvas">
              {faqSection.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                    >
                      <span className="font-serif text-lg font-medium text-ink">
                        {item.question}
                      </span>
                      <span className="shrink-0 text-muted">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="border-t border-rule bg-surface/40 px-6 py-4 text-sm leading-relaxed text-muted"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
