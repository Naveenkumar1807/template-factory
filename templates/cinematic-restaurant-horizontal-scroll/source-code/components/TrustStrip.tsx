import { siteConfig } from "@/site.config";

export function TrustStrip() {
  const { items, marqueePhrase } = siteConfig.trustStrip;
  const marqueeCopies = Array.from({ length: 6 }, () => marqueePhrase);

  return (
    <section aria-label="Hearth credentials" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-line">
          {items.map((item, idx) => (
            <div
              key={item.label}
              className={idx === 0 ? "lg:pr-6" : "lg:px-6"}
            >
              <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden border-t border-line bg-canvas py-3.5">
        <div className="flex w-max animate-ember-marquee items-center gap-8 whitespace-nowrap">
          {marqueeCopies.map((phrase, idx) => (
            <span
              key={idx}
              className="font-display text-lg italic tracking-wide text-ink/85 sm:text-xl"
            >
              {phrase.split("·").map((segment, segIdx, arr) => (
                <span key={segIdx}>
                  {segment}
                  {segIdx < arr.length - 1 && (
                    <span className="mx-2.5 text-ember">·</span>
                  )}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
