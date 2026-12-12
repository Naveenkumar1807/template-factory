import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function TrustStrip() {
  const { items } = siteConfig.trust;

  return (
    <section
      aria-label="Guest recognition and heritage credentials"
      className="border-y border-hairline bg-surface/65"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
        <Reveal>
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 md:divide-x md:divide-hairline">
            {items.map((item, idx) => (
              <div
                key={item.label}
                className={idx > 0 ? "md:pl-8" : ""}
              >
                <p className="font-display text-2xl font-normal tabular-nums text-ink sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-indigo">
                  {item.label}
                </p>
                <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
