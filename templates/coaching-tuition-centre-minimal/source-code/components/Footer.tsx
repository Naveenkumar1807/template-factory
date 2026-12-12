import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, contact, footer } = siteConfig;

  return (
    <footer
      id="site-footer"
      className="border-t border-rule/60 bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-rule/60 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-ink">
              {brand.name}
            </p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
              {brand.tagline}
            </p>
            <p className="mt-4 text-sm text-muted">
              {contact.addressLine1}, {contact.addressLine2} · {contact.cityPin}
            </p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.heading} className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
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
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Admissions Desk
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              <p>
                <a
                  href={contact.phoneHref}
                  className="font-medium tabular-nums text-ink transition-colors hover:text-accent"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="text-muted">{contact.email}</p>
              <p className="text-sm leading-relaxed text-muted">
                {contact.officeHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-sm text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p>{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
