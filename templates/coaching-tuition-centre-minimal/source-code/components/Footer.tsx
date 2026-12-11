import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, contact, footer } = siteConfig;

  return (
    <footer className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-rule pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-ink">
              {brand.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {brand.tagline}
            </p>
            <p className="mt-4 font-mono text-xs text-muted">
              {contact.addressLine1}, {contact.addressLine2} · {contact.cityPin}
            </p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.heading} className="md:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {col.heading}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-ink transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Admissions Desk
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                <a
                  href={contact.phoneHref}
                  className="font-mono text-ink hover:text-accent"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="text-muted">{contact.email}</p>
              <p className="font-mono text-xs text-muted">
                {contact.officeHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p className="font-mono text-[11px]">{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
