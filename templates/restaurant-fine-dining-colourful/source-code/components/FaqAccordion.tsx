"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { siteConfig } from "@/site.config";
import Reveal from "./Reveal";

export default function FaqAccordion() {
  const { faqSection } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(faqSection.items[0]?.id ?? null);

  return (
    <section id="faq" className="bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {faqSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {faqSection.subtitle}
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline rounded-3xl bg-surface px-6 sm:px-8">
              {faqSection.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div key={item.id} className="py-5 sm:py-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <span className="font-display text-lg font-semibold text-ink sm:text-xl">
                        {item.question}
                      </span>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-card text-ink">
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-accent" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4 text-accent" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div id={panelId} className="mt-3 pr-10 text-base leading-relaxed text-muted">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
