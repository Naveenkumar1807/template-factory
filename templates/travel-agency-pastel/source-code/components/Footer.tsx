import React from "react";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-border bg-surface/80 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-ink">
              {siteConfig.brand.name}
            </p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
              {siteConfig.footer.note}
            </p>
            <p className="mt-4 text-sm text-muted">
              {siteConfig.brand.established}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-base text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
              Studio & Contact
            </h3>
            <ul className="mt-4 space-y-3 text-base text-muted">
              <li>{siteConfig.enquirySection.studioLocation.address}</li>
              <li>
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="hover:text-ink"
                >
                  {siteConfig.brand.email}
                </a>
              </li>
              <li>{siteConfig.brand.phoneDisplay}</li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-4">
              {siteConfig.footer.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-sm font-medium text-accent hover:underline"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}. All rights
            reserved.
          </p>
          <p>{siteConfig.footer.licenseNote}</p>
        </div>
      </div>
    </footer>
  );
}
