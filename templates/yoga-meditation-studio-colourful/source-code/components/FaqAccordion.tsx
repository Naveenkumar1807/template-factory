"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqAccordion() {
  const faqs = siteConfig.faqSection.faqs;
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="border-b border-border bg-surface py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="text-sm font-semibold text-saffron">
                  {siteConfig.faqSection.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {siteConfig.faqSection.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                  {siteConfig.faqSection.intro}
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border rounded-3xl bg-card px-6 py-2 shadow-sm sm:px-8">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div key={faq.id} className="py-5">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-4 rounded-lg py-1 text-left text-base font-semibold text-ink transition-colors hover:text-saffron focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron sm:text-lg"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-saffron" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="mt-3 pr-6 text-base leading-relaxed text-muted"
                      >
                        {faq.answer}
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
