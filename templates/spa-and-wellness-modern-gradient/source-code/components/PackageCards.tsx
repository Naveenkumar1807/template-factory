"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/format";

export function PackageCards() {
  const { packages } = siteConfig;
  const [activeId, setActiveId] = useState<string>(
    packages.items.find((p) => p.featured)?.id ?? packages.items[0]?.id ?? ""
  );

  const activePackage =
    packages.items.find((p) => p.id === activeId) ?? packages.items[0];

  if (!activePackage) return null;

  const activeSavings =
    activePackage.originalPriceInr - activePackage.priceInr;
  const whatsappMsg = `Namaste! I would like to book the "${activePackage.name}" package (${activePackage.duration}, ${formatInr(activePackage.priceInr)}).`;

  return (
    <section
      id="packages"
      className="relative overflow-hidden border-b hairline bg-[var(--color-surface-alt)] aurora-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              02 / {packages.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]">
              {packages.title}
            </h2>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {packages.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Package Ledger + Luminous Spotlight Dossier */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-3 lg:col-span-7">
            {packages.items.map((pkg, idx) => {
              const isSelected = pkg.id === activePackage.id;
              const savings = pkg.originalPriceInr - pkg.priceInr;

              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setActiveId(pkg.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-col gap-3 rounded-3xl p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
                    isSelected
                      ? "glass-card shadow-lg ring-1 ring-[var(--color-primary)]"
                      : "border hairline bg-[var(--color-surface)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                      <span className="font-medium text-[var(--color-primary)]">
                        0{idx + 1}
                      </span>
                      <span className="text-[var(--color-muted)]">
                        {pkg.duration}
                      </span>
                      {pkg.badge && (
                        <span className="badge-soft-primary rounded-full px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal">
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                    <h3
                      className={`mt-2 font-serif text-2xl transition sm:text-3xl ${
                        isSelected
                          ? "italic text-[var(--color-primary)]"
                          : "text-[var(--color-text)]"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                  </div>

                  <div className="flex items-baseline gap-3 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
                    <span className="font-mono text-lg font-medium text-[var(--color-text)]">
                      {formatInr(pkg.priceInr)}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-muted)]">
                      <span className="line-through">
                        {formatInr(pkg.originalPriceInr)}
                      </span>
                      {savings > 0 && (
                        <span className="ml-2 font-medium text-[var(--color-primary)]">
                          −{formatInr(savings)}
                        </span>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <aside className="glass-card min-w-0 rounded-[2rem] p-6 shadow-xl sm:p-9 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between border-b hairline pb-4 font-mono text-xs uppercase tracking-[0.14em]">
              <span className="font-medium text-[var(--color-primary)]">
                Selected Immersion
              </span>
              <span className="text-[var(--color-muted)]">
                {activePackage.duration}
              </span>
            </div>

            <h3 className="mt-5 font-serif text-3xl font-normal text-[var(--color-text)] sm:text-4xl">
              {activePackage.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {activePackage.description}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y hairline py-4">
              <span className="font-serif text-3xl text-[var(--color-text)]">
                {formatInr(activePackage.priceInr)}
              </span>
              <span className="font-mono text-xs text-[var(--color-muted)] line-through">
                {formatInr(activePackage.originalPriceInr)}
              </span>
              {activeSavings > 0 && (
                <span className="badge-soft-primary ml-auto rounded-full px-3 py-1 font-mono text-xs font-medium">
                  Save {formatInr(activeSavings)}
                </span>
              )}
            </div>

            <ol className="mt-5 space-y-3">
              {activePackage.includes.map((inc, idx) => (
                <li
                  key={inc}
                  className="flex items-baseline gap-3 text-sm text-[var(--color-text)]"
                >
                  <span className="font-mono text-xs font-medium text-[var(--color-primary)]">
                    0{idx + 1}
                  </span>
                  <span>{inc}</span>
                </li>
              ))}
            </ol>

            <a
              href={buildWhatsAppUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terracotta mt-8 inline-flex w-full items-center justify-between rounded-full px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] shadow-md transition hover:scale-[1.01] hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <span>{packages.bookCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
