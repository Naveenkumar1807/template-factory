import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-hairline bg-surface text-ink"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-card font-display text-lg font-bold text-crimson">
                {siteConfig.brand.monogram}
              </span>
              <div>
                <p className="font-display text-2xl font-bold text-ink">
                  {siteConfig.brand.name}
                </p>
                <p className="text-xs font-medium text-muted">
                  {siteConfig.brand.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
              {siteConfig.footer.note}
            </p>
            <p className="mt-4 text-sm font-semibold tabular-nums text-crimson">
              FSSAI Reg. {siteConfig.brand.fssaiNumber}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-bold uppercase tracking-wider text-ink">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-base text-muted">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition hover:text-crimson"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="transition hover:text-crimson">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-bold uppercase tracking-wider text-ink">
              Order &amp; Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-base text-muted">
              <li>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium tabular-nums text-ink transition hover:text-crimson"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                Kitchen Desk:{" "}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="font-medium tabular-nums text-ink transition hover:text-crimson"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition hover:text-crimson"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-2.5 pt-3 text-xs font-semibold">
                <a
                  href={siteConfig.partners.swiggy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-hairline bg-card px-3.5 py-1.5 text-ink transition hover:border-crimson hover:text-crimson"
                >
                  Swiggy
                </a>
                <a
                  href={siteConfig.partners.zomato.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-hairline bg-card px-3.5 py-1.5 text-ink transition hover:border-crimson hover:text-crimson"
                >
                  Zomato
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-hairline bg-card px-3.5 py-1.5 text-ink transition hover:border-crimson hover:text-crimson"
                >
                  {siteConfig.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <p>{siteConfig.footer.copyright}</p>
          <p className="tabular-nums">{siteConfig.brand.hoursShort}</p>
        </div>
      </div>
    </footer>
  );
}
