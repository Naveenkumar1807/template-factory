import { Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";

export function FreshBakesMarquee() {
  const items = siteConfig.marqueeBakes;

  return (
    <div
      aria-label="Daily oven schedule ticker"
      className="marquee-wrapper relative overflow-hidden border-b border-border bg-surface/80 py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-8"
          >
            {items.map((entry, idx) => (
              <a
                key={`${dupIndex}-${idx}`}
                href="#fresh-bakes"
                tabIndex={dupIndex === 1 ? -1 : 0}
                className="group flex items-center gap-3 whitespace-nowrap text-sm transition-colors hover:text-cinnamon focus:outline-none focus-visible:underline"
              >
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0 text-jaggery"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-semibold text-cinnamon">
                  {entry.time}
                </span>
                <span className="font-display text-base font-medium text-ink group-hover:text-cinnamon">
                  {entry.item}
                </span>
                <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted">
                  {entry.note}
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
