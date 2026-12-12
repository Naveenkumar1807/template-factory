"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatRs } from "@/lib/format";
import { Reveal } from "@/components/Reveal";

export function PackagesSection() {
  const { packages } = siteConfig;

  const handleSelectPackage = (packageName: string) => {
    window.dispatchEvent(
      new CustomEvent("ember:select-package", { detail: packageName })
    );
    const reserveEl = document.getElementById("reserve");
    if (reserveEl) {
      reserveEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="packages"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember-ink">
              {packages.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {packages.heading}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              {packages.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {packages.items.map((pkg, idx) => {
            const featured = Boolean(pkg.recommended);
            return (
              <Reveal key={pkg.id} delayMs={idx * 70}>
                <article
                  className={`flex h-full flex-col justify-between rounded-3xl border p-8 transition-transform duration-300 hover:-translate-y-1 ${
                    featured
                      ? "border-ember bg-surface shadow-xl"
                      : "border-line bg-card"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-ink">
                        {featured ? "Most Requested" : "Dining Format"}
                      </p>
                      <span className="text-sm text-muted">
                        {pkg.priceUnit}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-semibold text-ink">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 text-base text-muted">{pkg.subtitle}</p>

                    <p className="mt-6 border-y border-line py-5 font-display text-4xl font-semibold text-ink">
                      {formatRs(pkg.priceRs)}
                    </p>

                    <ul className="mt-6 space-y-3.5 text-base text-ink/90">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-ember"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.name)}
                    className={`mt-8 inline-flex w-full items-center justify-between rounded-full px-6 py-4 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                      featured
                        ? "btn-ember"
                        : "border border-line bg-surface text-ink hover:border-ember hover:text-ember-ink"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
