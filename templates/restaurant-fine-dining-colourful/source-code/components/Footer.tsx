import { siteConfig } from "@/site.config";

export default function Footer() {
  const { brand, footer, navigation, contact } = siteConfig;

  return (
    <footer id="site-footer" className="border-t border-hairline bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-ink">{brand.name}</p>
            <p className="mt-1.5 text-sm font-medium text-accent">
              {brand.tagline} · {brand.city}
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
              {footer.note}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Explore</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reserve"
                  className="text-muted transition-colors hover:text-accent"
                >
                  Reserve Table
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-ink">Visit &amp; Connect</h3>
            <p className="mt-3.5 text-sm text-muted">
              {contact.addressLine1}, {contact.addressLine2}
            </p>
            <p className="mt-1 text-sm tabular-nums text-muted">{contact.phoneDisplay}</p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm">
              {footer.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-sm text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p>
            {brand.established} · {brand.chefName}
          </p>
        </div>
      </div>
    </footer>
  );
}
