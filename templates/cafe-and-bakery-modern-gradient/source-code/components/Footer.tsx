import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-lg">
            <p className="font-display text-xl font-semibold text-ink">
              {siteConfig.brand.name}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {siteConfig.footer.note}
            </p>
            <p className="mt-1 text-xs font-medium text-pistachio">
              {siteConfig.footer.dietaryNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs font-medium text-muted">
            {siteConfig.navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border/70 pt-5 text-xs text-muted sm:flex-row">
          <span>{siteConfig.footer.copyright}</span>
          <span className="font-mono">{siteConfig.contact.instagramHandle}</span>
        </div>
      </div>
    </footer>
  );
}
