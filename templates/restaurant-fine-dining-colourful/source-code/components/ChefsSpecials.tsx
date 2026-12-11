import Image from "next/image";
import { siteConfig, type ChefSpecial } from "@/site.config";
import { DietaryBadge, SpiceMeter } from "./DietaryBadge";

const ACCENT_MAP: Record<ChefSpecial["accent"], { border: string; bar: string; text: string }> = {
  cobalt: {
    border: "border-cobalt/40",
    bar: "bg-cobalt",
    text: "text-cobalt",
  },
  kokum: {
    border: "border-kokum/40",
    bar: "bg-kokum",
    text: "text-kokum",
  },
  saffron: {
    border: "border-saffron/50",
    bar: "bg-saffron",
    text: "text-saffron",
  },
  terracotta: {
    border: "border-terracotta/40",
    bar: "bg-terracotta",
    text: "text-terracotta",
  },
};

export default function ChefsSpecials() {
  const { specialsSection, chefsSpecials } = siteConfig;

  return (
    <section id="specials" className="border-b border-hairline bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Asymmetric Section Header */}
        <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="mb-2 flex items-center gap-3">
              <span className="inline-block h-2 w-6 bg-kokum" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {specialsSection.indexLabel}
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {specialsSection.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted sm:text-base lg:col-span-6">
            {specialsSection.subtitle}
          </p>
        </div>

        {/* Staggered Asymmetric Swiss Dish Showcases */}
        <div className="space-y-8">
          {chefsSpecials.map((dish, idx) => {
            const accent = ACCENT_MAP[dish.accent];
            const imageFirst = idx % 2 === 0;

            return (
              <article
                key={dish.id}
                className={`grid grid-cols-1 overflow-hidden border bg-card transition-colors lg:grid-cols-12 ${accent.border}`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[340px] ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={dish.image}
                    alt={dish.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    className={`absolute left-0 top-0 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-white ${accent.bar}`}
                  >
                    {dish.code} · {dish.region}
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3">
                      <DietaryBadge dietary={dish.dietary} />
                      <SpiceMeter level={dish.spiceLevel} />
                    </div>

                    <h3 className="font-display text-2xl font-semibold leading-snug text-ink sm:text-[1.75rem]">
                      {dish.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-hairline pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className={`text-xs font-medium ${accent.text}`}>
                        {dish.pairing}
                      </span>
                      <span className="font-mono text-lg font-semibold text-ink">
                        ₹{dish.priceInr.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
