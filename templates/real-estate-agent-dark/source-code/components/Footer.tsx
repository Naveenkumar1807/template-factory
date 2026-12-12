import React from "react";
import { siteConfig } from "@/site.config";
import { BrandEmblem } from "./Navbar";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-hairline bg-surface/80 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#" className="group inline-flex items-center gap-3">
              <BrandEmblem />
              <div>
                <span className="block font-display text-lg font-bold text-ink">
                  {siteConfig.brand.name}
                </span>
                <span className="block text-xs text-muted">
                  {siteConfig.brand.reraId}
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.brand.tagline}. Principal Advisory Desk led by{" "}
              <span className="font-semibold text-ink">
                {siteConfig.brand.principalName}
              </span>
              .
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-ink">Navigation</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {siteConfig.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted transition-colors hover:text-copper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Corridors</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {siteConfig.footer.corridorLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted transition-colors hover:text-copper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-ink">Connect</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {siteConfig.footer.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-muted transition-colors hover:text-copper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-hairline pt-6 text-xs leading-relaxed text-muted md:flex-row md:items-center">
          <p className="max-w-3xl">{siteConfig.footer.reraDisclaimer}</p>
          <p className="shrink-0 font-medium text-ink">
            {siteConfig.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
