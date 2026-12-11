import { siteConfig } from "@/site.config";

export function Footer() {
  return (
    <footer className="bg-surface text-ink">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-ink bg-card font-display text-base font-bold text-crimson">
                {siteConfig.brand.monogram}
              </span>
              <div>
                <p className="font-display text-xl font-bold text-ink">
                  {siteConfig.brand.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {siteConfig.brand.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.footer.note}
            </p>
            <p className="mt-3 font-mono text-xs text-brass">
              FSSAI Reg. {siteConfig.brand.fssaiNumber}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Sections
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-crimson">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Order &amp; Contact
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-ink hover:text-crimson"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                Kitchen Desk:{" "}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="font-mono text-ink hover:text-crimson"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-crimson"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="pt-2 flex items-center gap-3 font-mono text-xs">
                <a
                  href={siteConfig.partners.swiggy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline bg-card px-2.5 py-1 hover:border-brass"
                >
                  Swiggy
                </a>
                <a
                  href={siteConfig.partners.zomato.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline bg-card px-2.5 py-1 hover:border-crimson"
                >
                  Zomato
                </a>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline bg-card px-2.5 py-1 hover:border-ink"
                >
                  {siteConfig.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
          <p>{siteConfig.footer.copyright}</p>
          <p>{siteConfig.brand.hoursShort}</p>
        </div>
      </div>
    </footer>
  );
}
