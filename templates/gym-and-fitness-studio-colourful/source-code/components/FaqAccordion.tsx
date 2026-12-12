"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function FaqAccordion() {
  const { faq } = siteConfig;
  const [openId, setOpenId] = useState<string>(faq.items[0]?.id ?? "");

  return (
    <section
      id="faq"
      className="border-b border-border bg-surface py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              {faq.sectionLabel}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {faq.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {faq.subheading}
            </p>
          </Reveal>

          <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card lg:col-span-7">
            {faq.items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-8 sm:py-6"
                  >
                    <span className="font-display text-lg font-bold text-ink sm:text-xl">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-accent text-accentInk"
                          : "bg-surface text-ink"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-6 pb-6 text-base leading-relaxed text-muted sm:px-8 sm:pb-7"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
