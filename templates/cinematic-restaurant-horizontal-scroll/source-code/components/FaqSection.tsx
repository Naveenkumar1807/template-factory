"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqSection() {
  const { faq } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="border-b border-line bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
              {faq.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {faq.heading}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              {faq.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-6 py-1 text-left focus:outline-none focus-visible:text-ember-ink"
                >
                  <span className="font-display text-xl font-semibold text-ink sm:text-2xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ember transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="mt-3 pr-8 text-base leading-relaxed text-muted"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
