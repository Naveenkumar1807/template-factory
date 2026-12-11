import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, footer, contact } = siteConfig;

  return (
    <footer className="bg-canvas text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center border border-brass/70 bg-surface font-display text-lg text-brass"
              >
                {brand.monogram}
              </span>
              <div>
                <p className="font-display text-xl">{brand.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {brand.locationLabel} · {brand.established}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              {footer.heritageNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
              Host Residence
            </h3>
            <div className="mt-4 space-y-2 text-sm text-muted">
              {contact.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="pt-2 font-mono text-xs text-ink">{contact.phone}</p>
              <p className="font-mono text-xs text-ink">{contact.email}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p className="font-mono">{contact.checkInOut}</p>
        </div>
      </div>
    </footer>
  );
}
