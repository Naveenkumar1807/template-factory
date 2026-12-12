import { ExternalLink, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/site.config";

export function TrustStrip() {
  return (
    <section
      aria-label="Kitchen hygiene and delivery partners"
      className="border-b border-hairline bg-surface/70"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Hygiene & Dispatch Highlights */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {siteConfig.trustStrip.highlights.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5 text-sm">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-crimson"
                aria-hidden="true"
              />
              <span className="text-muted">{item.label}:</span>
              <span className="font-semibold text-ink tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Swiggy & Zomato Direct Order Links */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-muted">Also live on:</span>
          {siteConfig.trustStrip.partners.map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-4 py-1.5 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              <span>{partner.name}</span>
              <span className="text-crimson tabular-nums">{partner.rating}</span>
              <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
