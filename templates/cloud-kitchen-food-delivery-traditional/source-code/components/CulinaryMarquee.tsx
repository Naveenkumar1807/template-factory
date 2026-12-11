import { siteConfig } from "@/site.config";

/**
 * Signature Interaction: Continuous Culinary Craft Marquee.
 * Pauses gracefully on hover/focus and respects prefers-reduced-motion.
 */
export function CulinaryMarquee() {
  const repeated = [...siteConfig.marqueeItems, ...siteConfig.marqueeItems];

  return (
    <div
      aria-label="Kitchen craft highlights"
      className="marquee-wrapper overflow-hidden border-b border-hairline bg-surface py-3"
    >
      <div className="animate-rasoi-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="px-6 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink">
              {item}
            </span>
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 bg-crimson"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
