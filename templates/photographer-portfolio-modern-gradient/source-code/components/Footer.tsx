import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, navigation, contact, footer } = siteConfig;

  return (
    <footer className="bg-gallery-bg py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-gallery-border pb-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-xl font-bold uppercase tracking-[0.12em] text-gallery-text">
              {brand.name}
            </p>
            <p className="mt-2 max-w-md text-sm text-gallery-muted">{brand.tagline}</p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-gallery-muted">
              {brand.coordinateLabel}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gallery-amber">
              INDEX
            </p>
            <ul className="mt-3 space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.14em] text-gallery-muted hover:text-gallery-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gallery-indigo">
              DISPATCH
            </p>
            <ul className="mt-3 space-y-2 font-mono text-xs text-gallery-muted">
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-gallery-text">
                  {contact.email}
                </a>
              </li>
              <li>{contact.phoneDisplay}</li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gallery-text"
                >
                  {contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-[11px] text-gallery-muted">
          <p>{footer.copyright}</p>
          <p>{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
