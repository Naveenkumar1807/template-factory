"use client";

import React from "react";
import { ArrowRight, Check, Clock, ShieldCheck } from "lucide-react";
import { siteConfig, type ServicePackage } from "@/site.config";

interface ServicePackagesProps {
  onSelectPackage: (packageId: string) => void;
}

const ACCENT_STYLES: Record<
  ServicePackage["accent"],
  {
    headerBg: string;
    badgeBg: string;
    codeColor: string;
    checkBg: string;
    hoverBtn: string;
  }
> = {
  coral: {
    headerBg: "bg-coral/10",
    badgeBg: "bg-coral text-white",
    codeColor: "text-coral",
    checkBg: "bg-coral/15 text-coral",
    hoverBtn: "hover:bg-coral hover:text-white hover:border-coral",
  },
  cobalt: {
    headerBg: "bg-cobalt/10",
    badgeBg: "bg-cobalt text-white",
    codeColor: "text-cobalt",
    checkBg: "bg-cobalt/15 text-cobalt",
    hoverBtn: "hover:bg-cobalt hover:text-white hover:border-cobalt",
  },
  aqua: {
    headerBg: "bg-aqua/10",
    badgeBg: "bg-aqua text-[#12151C]",
    codeColor: "text-aqua",
    checkBg: "bg-aqua/15 text-aqua",
    hoverBtn: "hover:bg-aqua hover:text-[#12151C] hover:border-aqua",
  },
  amber: {
    headerBg: "bg-amber/10",
    badgeBg: "bg-amber text-white",
    codeColor: "text-amber",
    checkBg: "bg-amber/15 text-amber",
    hoverBtn: "hover:bg-amber hover:text-white hover:border-amber",
  },
};

export function ServicePackages({ onSelectPackage }: ServicePackagesProps) {
  const { packages } = siteConfig;

  return (
    <section id="packages" className="border-b border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cobalt">
              {packages.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {packages.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {packages.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {packages.items.map((pkg) => {
            const style = ACCENT_STYLES[pkg.accent];
            return (
              <article
                key={pkg.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div>
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 border-b border-line px-6 py-4 ${style.headerBg}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-xs font-semibold ${style.codeColor}`}
                      >
                        {pkg.code}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.badgeBg}`}
                      >
                        {pkg.badge}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {pkg.duration}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold text-ink">
                        {pkg.name}
                      </h3>
                      <div className="text-right">
                        <span className="block text-[11px] font-medium text-muted">
                          Starts at
                        </span>
                        <span className="font-display text-2xl font-bold text-ink">
                          ₹{pkg.startingPriceInr.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2 text-sm text-muted">{pkg.tagline}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                      {pkg.includes.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-sm text-ink/90"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${style.checkBg}`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface/60 px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <ShieldCheck className="h-4 w-4 text-cobalt" />
                    {pkg.warranty}
                  </span>

                  <a
                    href="#booking"
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-ink transition-colors ${style.hoverBtn}`}
                  >
                    Select Package
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
