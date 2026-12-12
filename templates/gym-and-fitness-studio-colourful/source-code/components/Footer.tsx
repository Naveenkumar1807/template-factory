import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { BrandEmblem } from "@/components/BrandEmblem";

export function Footer() {
  return (
    <footer id="site-footer" className="bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandEmblem className="h-9 w-9 shrink-0" />
              <span className="font-display text-xl font-extrabold tracking-tight">
                {siteConfig.brand.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-4 text-sm text-muted">
              {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="text-sm font-semibold text-accent">
              Navigation
            </span>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="text-sm font-semibold text-accent">
              Community Channels
            </span>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footer.socials.map((soc) => (
                <li key={soc.label}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5 text-sm transition-colors hover:border-ink/40"
                  >
                    <span className="font-semibold text-ink">{soc.label}</span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      {soc.handle}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-sm text-muted sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.
          </span>
          <span>{siteConfig.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
