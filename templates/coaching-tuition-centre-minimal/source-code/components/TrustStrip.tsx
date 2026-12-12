import { siteConfig } from "@/site.config";

export function TrustStrip() {
  const { items } = siteConfig.trustStrip;

  return (
    <section
      aria-label="Cohort outcomes and batch guarantee"
      className="border-y border-rule/60 bg-surface/70 py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:gap-10">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm text-muted">{item.label}</dt>
              <dd className="order-1 font-serif text-2xl font-medium tracking-tight text-ink tabular-nums sm:text-3xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
