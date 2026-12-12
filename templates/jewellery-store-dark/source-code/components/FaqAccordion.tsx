"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  const { faq } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-hairline bg-onyx py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-brass">{faq.eyebrow}</p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
                {faq.heading}
              </h2>
              <p className="text-base leading-relaxed text-ash sm:text-lg">
                {faq.subcopy}
              </p>
            </div>
          </Reveal>

          <div className="divide-y divide-hairline border-y border-hairline lg:col-span-7">
            {faq.items.map((item, idx) => {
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
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-brass"
                    >
                      <span className="font-display text-xl text-ivory sm:text-2xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-brass transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pr-8 text-base leading-relaxed text-ash"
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
    </section>
  );
}
