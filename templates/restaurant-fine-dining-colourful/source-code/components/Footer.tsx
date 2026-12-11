import { siteConfig } from "@/site.config";

export default function Footer() {
  const { brand, footer, navigation } = siteConfig;

  return (
    <footer className="bg-canvas py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-ink">{brand.name}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-terracotta">
              {brand.tagline} · {brand.city}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {footer.note}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted transition-colors hover:text-terracotta"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
              Connect
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {footer.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-terracotta"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p className="font-mono uppercase tracking-wider">
            {brand.established} · {brand.chefName}
          </p>
        </div>
      </div>
    </footer>
  );
}
