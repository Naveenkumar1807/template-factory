import React from "react";
import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, contact, nav, footer } = siteConfig;

  return (
    <footer className="bg-surface text-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-bold tracking-tight text-ink">
            {brand.name}
          </p>
          <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-muted">
            {footer.about}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {footer.paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-ink"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-coral">
            Quick Links
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-medium text-ink/80 transition-colors hover:text-coral"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-cobalt">
            Workshop Desk
          </p>
          <div className="mt-3 space-y-1.5 text-sm text-muted">
            <p className="font-semibold text-ink">{contact.addressLine1}</p>
            <p>{contact.addressLine2}</p>
            <p className="pt-1 text-xs text-ink">{contact.hours}</p>
            <p className="font-mono text-xs font-semibold text-coral">
              {contact.phoneDisplay} · {contact.email}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-card px-4 py-4 text-center text-xs text-muted">
        {footer.copyright}
      </div>
    </footer>
  );
}
