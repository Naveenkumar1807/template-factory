import React from "react";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/site.config";
import { BentoTile } from "./BentoTile";

export function AdvisoryCovenant() {
  return (
    <section
      id="covenant"
      aria-labelledby="covenant-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-verdigris">
            04 · Institutional Acquisition Protocol
          </span>
          <h2
            id="covenant-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Four-Stage MahaRERA Due Diligence
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
          <ShieldCheck className="h-4 w-4 text-verdigris" />
          {siteConfig.brand.reraId}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.covenantSteps.map((item) => (
          <BentoTile key={item.step} className="p-5 sm:p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <span className="font-mono text-2xl font-bold text-copper">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
              <div className="border-t border-hairline pt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Deliverable:{" "}
                </span>
                <span className="font-mono text-[11px] font-semibold text-verdigris">
                  {item.deliverable}
                </span>
              </div>
            </div>
          </BentoTile>
        ))}
      </div>
    </section>
  );
}
