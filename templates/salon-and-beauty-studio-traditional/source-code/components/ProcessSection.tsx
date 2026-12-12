import React from "react";
import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function ProcessSection() {
  const { process } = siteConfig;

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="bg-surface/65 py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 5 cols: Large Rounded Botanical Ritual Photography */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold tracking-wide text-accent mb-3">
                {process.eyebrow}
              </p>
              <h2
                id="process-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-ink"
              >
                {process.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                {process.subtitle}
              </p>

              <div className="mt-8 relative aspect-square w-full rounded-3xl overflow-hidden bg-card shadow-md">
                <Image
                  src={process.featureImage}
                  alt={process.featureImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right 7 cols: 4 Numbered Consultation & Ritual Steps */}
            <div className="lg:col-span-7 space-y-6">
              {process.steps.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl bg-card p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-start gap-5 hover:-translate-y-0.5 transition-transform duration-300"
                >
                  <span className="font-display text-3xl sm:text-4xl font-semibold text-accent shrink-0 leading-none">
                    {item.step}
                  </span>
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium text-muted">
                        {item.durationHint}
                      </span>
                    </div>
                    <p className="text-base text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
