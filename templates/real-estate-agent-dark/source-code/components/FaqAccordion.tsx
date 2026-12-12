"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(siteConfig.faq.items[0]?.id ?? "");

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-copper">Advisory Clarity</p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {siteConfig.faq.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {siteConfig.faq.subheading}
            </p>
          </div>

          <BentoTile className="divide-y divide-hairline lg:col-span-8">
            {siteConfig.faq.items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const btnId = `faq-button-${item.id}`;

              return (
                <div key={item.id} className="px-6 py-5 sm:px-8 sm:py-6">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-lg"
                  >
                    <span className="font-display text-lg font-bold text-ink sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-copper transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="mt-3 pr-8 text-base leading-relaxed text-muted"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </BentoTile>
        </div>
      </Reveal>
    </section>
  );
}
