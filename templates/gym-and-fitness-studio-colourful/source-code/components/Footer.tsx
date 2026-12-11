import React from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center bg-vermilion font-display text-sm font-extrabold text-white">
                {siteConfig.brand.shortMark}
              </span>
              <span className="font-display text-xl font-extrabold uppercase tracking-tight">
                {siteConfig.brand.name}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-4 font-mono text-xs text-muted">
              {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-vermilion">
              Navigation
            </span>
            <ul className="mt-3 space-y-2">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-xs uppercase tracking-wider text-muted hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
              Community Channels
            </span>
            <ul className="mt-3 space-y-2.5">
              {siteConfig.footer.socials.map((soc) => (
                <li key={soc.label}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-border bg-card px-3.5 py-2 font-mono text-xs transition-colors hover:border-ink"
                  >
                    <span className="font-bold text-ink">{soc.label}</span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      {soc.handle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.
          </span>
          <span>{siteConfig.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
