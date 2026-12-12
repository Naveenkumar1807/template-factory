"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqAccordion() {
  const { faqSection } = siteConfig;
  const [openId, setOpenId] = useState<string>(faqSection.items[0]?.id ?? "");

  return (
    <section
      id="faq"
      className="border-t border-gallery-border/70 bg-gallery-surface/40 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight text-gallery-text sm:text-5xl">
                {faqSection.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gallery-muted sm:text-lg">
                {faqSection.subheading}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-gallery-border border-y border-gallery-border">
              {faqSection.items.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <Reveal key={item.id} delayMs={idx * 50}>
                    <div>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenId((prev) => (prev === item.id ? "" : item.id))
                        }
                        className="flex w-full items-center justify-between gap-4 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
                      >
                        <span className="font-display text-lg font-bold text-gallery-text sm:text-xl">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-gallery-indigo transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        className="pb-6 pr-8 text-base leading-relaxed text-gallery-muted"
                      >
                        {item.answer}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
