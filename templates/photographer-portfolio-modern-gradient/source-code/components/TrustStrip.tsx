import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/Reveal";

export function TrustStrip() {
  const { trustStrip } = siteConfig;

  return (
    <section
      aria-label="Editorial publications and studio track record"
      className="border-y border-gallery-border/80 bg-gallery-surface/50 py-7 sm:py-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-semibold tracking-wide text-gallery-indigo">
            {trustStrip.summary}
          </p>

          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {trustStrip.publications.map((pub) => (
              <li
                key={pub}
                className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-gallery-muted sm:text-base"
              >
                {pub}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
