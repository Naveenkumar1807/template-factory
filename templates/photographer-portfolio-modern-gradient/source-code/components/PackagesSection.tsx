import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/site.config";

interface PackagesSectionProps {
  selectedPackageId: string;
  onSelectPackage: (packageId: string) => void;
}

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  const { packagesSection } = siteConfig;

  const handleChoose = (id: string) => {
    onSelectPackage(id);
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="packages"
      className="border-b border-gallery-border bg-gallery-surface/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-gallery-border pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gallery-amber">
              {packagesSection.indexLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-gallery-text sm:text-5xl">
              {packagesSection.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-gallery-muted sm:text-base">
              {packagesSection.subheading}
            </p>
          </div>
        </div>

        {/* Tiered Swiss Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {packagesSection.tiers.map((tier) => {
            const isSelected = selectedPackageId === tier.id;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between p-6 sm:p-8 ${
                  tier.featured
                    ? "gradient-prism-border bg-gallery-elevated shadow-xl"
                    : "border border-gallery-border bg-gallery-bg"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gallery-indigo">
                      {tier.code}
                    </span>
                    {tier.featured && (
                      <span className="bg-gradient-to-r from-gallery-indigo to-gallery-amber px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                        Signature
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-gallery-text">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gallery-muted">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 border-y border-gallery-border py-5">
                    <p className="font-display text-3xl font-extrabold tracking-tight text-gallery-text sm:text-4xl">
                      {tier.priceInr}
                    </p>
                    <p className="mt-1 font-mono text-xs text-gallery-muted">
                      {tier.duration} · Delivery in {tier.turnaround}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gallery-text">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gallery-amber" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoose(tier.id)}
                  className={`mt-8 flex w-full items-center justify-center gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo ${
                    tier.featured || isSelected
                      ? "bg-gradient-to-r from-gallery-indigo via-gallery-violet to-gallery-amber text-white hover:opacity-95"
                      : "border border-gallery-border bg-gallery-surface text-gallery-text hover:border-gallery-indigo"
                  }`}
                >
                  <span>{isSelected ? "Selected — Proceed Below" : "Select Package"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Add-ons Strip */}
        <div className="mt-10 border border-gallery-border bg-gallery-bg p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gallery-border pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gallery-text">
              Optional Archival Add-Ons
            </p>
            <p className="font-mono text-[11px] text-gallery-muted">
              {packagesSection.currencyNote}
            </p>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packagesSection.addons.map((addon) => (
              <div
                key={addon.name}
                className="flex flex-col justify-between border-l-2 border-gallery-indigo/60 pl-3.5"
              >
                <p className="text-sm text-gallery-text">{addon.name}</p>
                <p className="mt-1.5 font-mono text-xs font-medium text-gallery-amber">
                  {addon.priceInr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
