import React from "react";
import { PhoneCall, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/theme";

export function Footer() {
  return (
    <footer className="bg-canvas text-ink">
      {/* Four-Glaze Jaipur Ceramic Ribbon */}
      <div aria-hidden="true" className="grid grid-cols-4 h-1.5">
        <div className="bg-teal" />
        <div className="bg-coral" />
        <div className="bg-amber" />
        <div className="bg-cobalt" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-border pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl text-ink">
              {siteConfig.brand.name}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-teal">
              {siteConfig.brand.editionLabel}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.footer.summary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Studio Sections
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-teal">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              Urgent Toothache Desk
            </p>
            <p className="mt-3 text-sm text-muted">
              {siteConfig.clinic.emergencyDisplay}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={siteConfig.clinic.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-ink hover:border-teal"
              >
                <PhoneCall className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                Call Reception
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.whatsapp.buttonLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
