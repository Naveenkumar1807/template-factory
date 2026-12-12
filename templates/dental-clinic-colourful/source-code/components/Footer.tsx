import React from "react";
import { Mail, MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/theme";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-border bg-canvas text-ink"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-border/80 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl text-ink">
              {siteConfig.brand.name}
            </p>
            <p className="mt-1.5 text-sm font-medium text-accent">
              {siteConfig.brand.locationLabel} · {siteConfig.brand.registrationNote}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              {siteConfig.footer.summary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-ink">Studio Navigation</p>
            <ul className="mt-4 space-y-2.5 text-base text-muted">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="transition-colors hover:text-accent"
                >
                  Patient FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-ink">
              Reception &amp; Toothache Desk
            </p>
            <p className="mt-4 text-base text-muted">
              {siteConfig.clinic.emergencyDisplay}
            </p>
            <a
              href={`mailto:${siteConfig.clinic.email}`}
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              {siteConfig.clinic.email}
            </a>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={siteConfig.clinic.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent"
              >
                <PhoneCall className="h-4 w-4 text-accent" aria-hidden="true" />
                Call Reception
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {siteConfig.whatsapp.buttonLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-sm text-muted sm:flex-row sm:items-center">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
