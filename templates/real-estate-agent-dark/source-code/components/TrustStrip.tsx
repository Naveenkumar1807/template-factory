import React from "react";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/site.config";

export function TrustStrip() {
  return (
    <section
      aria-label="Advisory credentials and micro-market reach"
      className="border-b border-hairline bg-surface/75"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {siteConfig.trustStrip.map((item, idx) => (
            <div
              key={item.label}
              className={`flex items-start gap-3 ${
                idx > 0 ? "lg:border-l lg:border-hairline lg:pl-6" : ""
              }`}
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted">{item.label}</p>
                <p className="mt-0.5 font-display text-sm font-bold text-ink sm:text-base">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
