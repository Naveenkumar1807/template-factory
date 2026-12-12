import { Award } from "lucide-react";
import { siteConfig } from "@/site.config";
import Reveal from "./Reveal";

export default function TrustStrip() {
  const { trustStrip } = siteConfig;

  return (
    <section
      aria-label="Dining recognition and ratings"
      className="border-y border-hairline bg-surface py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-hairline">
            {trustStrip.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-start gap-3.5 ${
                  idx > 0 ? "lg:pl-8" : ""
                } ${idx < trustStrip.length - 1 ? "lg:pr-8" : ""}`}
              >
                <Award className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-display text-xl font-semibold tracking-tight text-ink">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">{item.source}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
