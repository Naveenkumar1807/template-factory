import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, navigation, contact, footer } = siteConfig;

  return (
    <footer
      id="site-footer"
      className="border-t border-gallery-border bg-gallery-surface/75 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-gallery-border pb-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-2xl font-bold tracking-tight text-gallery-text">
              {brand.name}
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-gallery-muted">
              {brand.tagline}
            </p>
            <p className="mt-4 text-sm font-medium text-gallery-indigo">
              {brand.locationLabel} · {brand.established}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gallery-indigo">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navigation.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm font-medium text-gallery-muted transition hover:text-gallery-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gallery-indigo">
              Studio Desk
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-gallery-muted">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition hover:text-gallery-text"
                >
                  {contact.email}
                </a>
              </li>
              <li>{contact.phoneDisplay}</li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gallery-text"
                >
                  {contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-sm text-gallery-muted">
          <p>{footer.copyright}</p>
          <p>{footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
