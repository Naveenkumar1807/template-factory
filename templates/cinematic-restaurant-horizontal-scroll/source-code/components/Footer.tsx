import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, footer, navigation, contact } = siteConfig;

  return (
    <footer
      id="site-footer"
      className="bg-surface py-16 text-ink"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-10 border-b border-line pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold text-ink">
              {brand.shortName}
            </p>
            <p className="mt-3 max-w-sm text-base text-muted">
              {footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-ink">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-base">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted transition hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-ink">
              Visit &amp; Concierge
            </p>
            <p className="mt-4 text-base text-ink">{contact.addressLine1}</p>
            <p className="text-sm text-muted">
              {contact.addressLine2}, {contact.cityPin}
            </p>
            <p className="mt-3 text-sm text-muted">{contact.timingsValue}</p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {contact.phoneDisplay}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {footer.copyrightOwner}. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {footer.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink transition hover:text-ember-ink"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
