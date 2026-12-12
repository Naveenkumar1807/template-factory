import { Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";

export function FreshBakesMarquee() {
  const items = siteConfig.marqueeBakes;

  return (
    <div
      aria-label="Daily oven schedule ticker"
      className="marquee-wrapper relative overflow-hidden border-b border-border/80 bg-surface/80 py-4"
    >
      <div className="animate-marquee flex items-center gap-10">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-10"
          >
            {items.map((entry, idx) => (
              <a
                key={`${dupIndex}-${idx}`}
                href="#fresh-bakes"
                tabIndex={dupIndex === 1 ? -1 : 0}
                className="group flex items-center gap-3 whitespace-nowrap text-base transition-colors hover:text-jaggery focus:outline-none focus-visible:underline"
              >
                <Sparkles
                  className="h-4 w-4 shrink-0 text-jaggery"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-jaggery">
                  {entry.time}
                </span>
                <span className="font-display text-lg font-medium text-ink group-hover:text-jaggery">
                  {entry.item}
                </span>
                <span className="rounded-full bg-card px-3 py-1 text-xs font-medium text-muted shadow-xs">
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
