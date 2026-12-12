import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, footer, navigation, contact } = siteConfig;

  return (
    <footer
      id="site-footer"
      className="bg-[var(--color-footer-bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b hairline pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
              {brand.shortName}
            </p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-[var(--color-muted)]">
              {footer.description}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-muted)]">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-[var(--color-text)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {footer.hoursTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-muted)]">
              {contact.hours.map((slot) => (
                <li key={slot.days}>
                  <span className="font-medium text-[var(--color-text)]">
                    {slot.days}:
                  </span>{" "}
                  {slot.time}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {footer.connectTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-muted)]">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-[var(--color-text)]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs tracking-[0.04em] text-[var(--color-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {footer.copyrightOwner}
          </p>
          <p>{footer.legalNote}</p>
        </div>
      </div>
    </footer>
  );
}
