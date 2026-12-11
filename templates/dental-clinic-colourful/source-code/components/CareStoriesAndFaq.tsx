"use client";

import React, { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { siteConfig } from "@/site.config";
import { accentBadgeClasses, accentBarClasses } from "@/lib/theme";
import { RevealBlock } from "@/components/ScrollReveal";

export function CareStoriesAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(
    siteConfig.storiesAndFaq.faqs[0]?.id ?? ""
  );

  return (
    <section
      id="stories"
      className="border-b border-border bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Patient Care Notes */}
          <div className="lg:col-span-5">
            <RevealBlock>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber">
                Section {siteConfig.storiesAndFaq.sectionIndex} · Patient Notes
              </span>
              <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
                {siteConfig.storiesAndFaq.storiesHeading}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                {siteConfig.storiesAndFaq.storiesSubheading}
              </p>

              <div className="mt-7 space-y-5">
                {siteConfig.storiesAndFaq.stories.map((story) => (
                  <blockquote
                    key={story.id}
                    className="relative border border-border bg-card p-5 sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-1 ${accentBarClasses[story.accent]}`}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${accentBadgeClasses[story.accent]}`}
                      >
                        {story.treatment}
                      </span>
                      <Quote
                        className="h-4 w-4 text-muted/60"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-ink">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <footer className="mt-4 font-mono text-xs text-muted">
                      <strong className="font-semibold text-ink">
                        {story.patientName}
                      </strong>{" "}
                      · {story.neighbourhood}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </RevealBlock>
          </div>

          {/* Right: Accessible FAQ Accordion */}
          <div className="lg:col-span-7">
            <RevealBlock delayMs={90}>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                Before You Visit
              </span>
              <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
                {siteConfig.storiesAndFaq.faqHeading}
              </h2>

              <div className="mt-7 divide-y divide-border border border-border bg-card">
                {siteConfig.storiesAndFaq.faqs.map((faq) => {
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
                          onClick={() =>
                            setOpenFaqId(isOpen ? "" : faq.id)
                          }
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-surface/60 sm:px-6"
                        >
                          <span className="text-sm font-semibold text-ink sm:text-base">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-teal transition-transform duration-200 ${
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
                        className="border-t border-border/60 bg-surface/40 px-5 py-4 text-sm leading-relaxed text-muted sm:px-6"
                      >
                        {faq.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
