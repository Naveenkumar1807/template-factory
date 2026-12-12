"use client";

import React from "react";
import { Gem, Lock, RefreshCw, ShieldCheck } from "lucide-react";
import { siteConfig, type TrustCredential } from "@/site.config";
import { Reveal } from "./Reveal";

function CredentialIcon({ icon }: { icon: TrustCredential["icon"] }) {
  const iconClass = "h-5 w-5 shrink-0 text-brass";
  switch (icon) {
    case "shield":
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case "gem":
      return <Gem className={iconClass} aria-hidden="true" />;
    case "refresh":
      return <RefreshCw className={iconClass} aria-hidden="true" />;
    case "lock":
      return <Lock className={iconClass} aria-hidden="true" />;
  }
}

export function TrustStrip() {
  return (
    <section
      aria-label="Hallmark and certification credentials"
      className="border-y border-hairline bg-onyx"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {siteConfig.trustStrip.map((item) => (
              <div key={item.id} className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-atelier">
                  <CredentialIcon icon={item.icon} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ivory sm:text-base">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-ash">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
