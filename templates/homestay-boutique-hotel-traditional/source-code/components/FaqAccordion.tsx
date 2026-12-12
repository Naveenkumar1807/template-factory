"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function FaqAccordion() {
  const { faqs } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(faqs.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="border-t border-hairline bg-surface/45 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="faqs-heading"
              className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {faqs.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {faqs.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-hairline rounded-3xl border border-hairline bg-card px-6 sm:px-10">
          {faqs.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id} className="py-5 sm:py-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-xl font-normal text-ink sm:text-2xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-indigo transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pt-3 text-base leading-relaxed text-muted"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
