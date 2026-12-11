import {
  BookOpen,
  Car,
  Clock,
  Coffee,
  Compass,
  Flame,
  ShieldCheck,
  Sparkles,
  Utensils,
  Waves,
  Wifi,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/site.config";

const ICON_MAP: Record<string, LucideIcon> = {
  Utensils,
  Coffee,
  Flame,
  ShieldCheck,
  Waves,
  BookOpen,
  Wifi,
  Wind,
  Compass,
  Car,
  Sparkles,
  Clock,
};

export function AmenitiesLedger() {
  const { amenities } = siteConfig;

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="border-b border-hairline bg-surface/55"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
            {amenities.sectionCode}
          </p>
          <h2
            id="amenities-heading"
            className="mt-4 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl"
          >
            {amenities.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {amenities.intro}
          </p>
        </div>

        {/* Multi-column Ruled Editorial Ledger */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-hairline border border-hairline bg-card lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {amenities.groups.map((group) => (
            <div key={group.code} className="p-6 sm:p-8">
              <div className="border-b border-hairline pb-5">
                <span className="font-mono text-xs text-brass">
                  {group.code}
                </span>
                <h3 className="mt-2 font-display text-2xl font-normal text-ink">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{group.subtitle}</p>
              </div>

              <ul className="mt-6 space-y-6">
                {group.items.map((item) => {
                  const Icon = ICON_MAP[item.icon] ?? Sparkles;
                  return (
                    <li key={item.name} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-surface text-indigo">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-ink">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.note}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
