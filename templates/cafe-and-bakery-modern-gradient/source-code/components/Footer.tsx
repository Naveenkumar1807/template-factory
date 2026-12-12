import { Instagram, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-border/80 bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <div className="max-w-lg">
            <p className="font-display text-2xl font-semibold text-ink">
              {siteConfig.brand.name}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {siteConfig.footer.note}
            </p>
            <p className="mt-2 text-sm font-medium text-jaggery">
              {siteConfig.footer.dietaryNote}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 text-sm font-medium text-muted">
              {siteConfig.navigation.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 text-sm text-muted">
              <a
                href={`tel:${siteConfig.contact.phoneDisplay.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Phone className="h-4 w-4 text-jaggery" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Mail className="h-4 w-4 text-jaggery" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Instagram className="h-4 w-4 text-jaggery" aria-hidden="true" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border/70 pt-6 text-sm text-muted sm:flex-row">
          <span>{siteConfig.footer.copyright}</span>
          <span>{siteConfig.brand.established}</span>
        </div>
      </div>
    </footer>
  );
}
