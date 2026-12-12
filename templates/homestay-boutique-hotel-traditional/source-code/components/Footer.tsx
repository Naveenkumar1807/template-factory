import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, footer, contact } = siteConfig;

  return (
    <footer
      id="site-footer"
      className="border-t border-hairline bg-surface/60 text-ink"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-normal text-ink">
              {brand.name}
            </p>
            <p className="mt-1 text-sm font-medium text-indigo">
              {brand.locationLabel} · {brand.established}
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              {footer.heritageNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted transition-colors hover:text-indigo"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-ink">Host Residence</h3>
            <div className="mt-4 space-y-2 text-sm text-muted sm:text-base">
              {contact.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2 font-medium text-ink">{contact.phone}</p>
              <p className="font-medium text-ink">{contact.email}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
              {footer.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo transition-colors hover:underline"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p>{contact.checkInOut}</p>
        </div>
      </div>
    </footer>
  );
}
