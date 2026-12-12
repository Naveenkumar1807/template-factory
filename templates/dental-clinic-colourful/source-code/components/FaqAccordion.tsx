"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqAccordion() {
  const [openFaqId, setOpenFaqId] = useState<string>(
    siteConfig.faqs.items[0]?.id ?? ""
  );

  return (
    <section id="faq" className="bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
              {siteConfig.faqs.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.faqs.subheading}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 divide-y divide-border rounded-3xl bg-card shadow-sm ring-1 ring-border/70">
            {siteConfig.faqs.items.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-btn`;

              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors hover:bg-surface/60 sm:px-8"
                    >
                      <span className="text-base font-semibold text-ink sm:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-accent transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="border-t border-border/60 bg-surface/40 px-6 py-5 text-base leading-relaxed text-muted sm:px-8"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
