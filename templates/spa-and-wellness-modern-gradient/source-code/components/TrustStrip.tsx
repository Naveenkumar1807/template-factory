import { siteConfig } from "@/site.config";
import { Reveal } from "./Reveal";

export function TrustStrip() {
  const { trustStrip } = siteConfig;

  return (
    <section
      aria-label="Sanctuary accolades and standards"
      className="border-y hairline bg-[var(--color-surface)] py-7 sm:py-8"
    >
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[color-mix(in_srgb,var(--color-text)_12%,transparent)]">
          {trustStrip.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-center lg:px-7 first:lg:pl-0 last:lg:pr-0"
            >
              <p className="font-serif text-xl leading-snug text-[var(--color-text)] sm:text-2xl">
                {item.label}
              </p>
              <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
