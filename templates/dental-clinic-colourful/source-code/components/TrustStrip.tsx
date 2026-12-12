import React from "react";
import { ShieldCheck, Sparkles, Star, Wallet } from "lucide-react";
import { siteConfig, TrustItem } from "@/site.config";

const iconMap: Record<TrustItem["icon"], React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  star: Star,
  wallet: Wallet,
};

export function TrustStrip() {
  return (
    <section
      aria-label="Clinical Accreditations & Care Standards"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {siteConfig.trustStrip.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.id} className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.label}</p>
                  <p className="text-sm text-muted">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
