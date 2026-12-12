import React from "react";
import { Compass, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
              <span className="font-display text-xl font-semibold text-ink">
                {siteConfig.brand.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.footer.note}
            </p>
            <p className="mt-3 font-mono text-[11px] text-muted">
              {siteConfig.brand.coordinatesLabel}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Explore</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {siteConfig.footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ink transition-colors hover:text-accent hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              Instant Concierge
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.brand.licenseNote}</p>
        </div>
      </div>
    </footer>
  );
}
