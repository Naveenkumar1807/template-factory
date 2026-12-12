"use client";

import React from "react";
import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  const { process } = siteConfig;

  return (
    <section
      id="process"
      className="border-b border-hairline bg-onyx py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-14 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-6">
              <p className="text-sm font-semibold text-brass">
                {process.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ivory sm:text-5xl">
                {process.heading}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-ash sm:text-lg">
                {process.subcopy}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {process.steps.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 70}>
              <div className="flex h-full flex-col justify-between space-y-6 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                <div className="space-y-4">
                  <span className="block font-display text-4xl text-brass tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-2xl text-ivory">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-ash">
                    {item.description}
                  </p>
                </div>
                <p className="border-t border-hairline/70 pt-4 text-sm font-medium text-brass">
                  {item.highlight}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
