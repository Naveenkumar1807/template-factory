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
      className="marquee-wrapper overflow-hidden border-b border-hairline bg-canvas py-4"
    >
      <div className="animate-rasoi-marquee items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-7 text-sm font-semibold tracking-[0.14em] text-ink">
              {item}
            </span>
            <span
              className="inline-block h-2 w-2 rotate-45 bg-crimson"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
