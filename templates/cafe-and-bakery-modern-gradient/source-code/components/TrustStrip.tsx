import { Coffee, Flame, Star, Wheat } from "lucide-react";
import { siteConfig } from "@/site.config";

const ICONS = {
  star: Star,
  wheat: Wheat,
  coffee: Coffee,
  flame: Flame,
} as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Roastery & bakery highlights"
      className="border-b border-border/80 bg-surface/70 py-6 sm:py-7"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {siteConfig.trustStrip.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.id}
                className="flex items-center gap-3.5 lg:justify-center"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-jaggery/12 text-jaggery">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted sm:text-sm">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
