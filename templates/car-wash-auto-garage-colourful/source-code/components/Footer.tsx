import React from "react";
import { siteConfig } from "@/site.config";

export function Footer() {
  const { brand, contact, nav, footer } = siteConfig;

  return (
    <footer id="site-footer" className="bg-surface text-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="M4 16L9 6H13.5L8.5 16H4Z" fill="currentColor" />
                <path
                  d="M11.5 18L16.5 8H21L16 18H11.5Z"
                  fill="currentColor"
                  fillOpacity="0.65"
                />
              </svg>
            </span>
            <p className="font-display text-2xl font-bold tracking-tight text-ink">
              {brand.name}
            </p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {footer.about}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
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
          <ul className="mt-4 space-y-2.5 text-sm">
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
            <li>
              <a
                href="#faq"
                className="font-medium text-ink/80 transition-colors hover:text-coral"
              >
                FAQ
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-coral">
            Workshop &amp; Socials
          </p>
          <div className="mt-4 space-y-2 text-sm text-muted">
            <p className="font-semibold text-ink">{contact.addressLine1}</p>
            <p>{contact.addressLine2}</p>
            <p className="pt-1 text-xs font-medium text-ink">{contact.hours}</p>
            <p className="text-sm font-semibold text-coral tabular-nums">
              {contact.phoneDisplay}
            </p>
            <p className="text-xs text-muted">{contact.email}</p>
            <p className="pt-1 text-xs text-muted">
              Instagram: {contact.instagramHandle} · YouTube: {contact.youtubeHandle}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-card px-4 py-5 text-center text-xs text-muted">
        {footer.copyright}
      </div>
    </footer>
  );
}
