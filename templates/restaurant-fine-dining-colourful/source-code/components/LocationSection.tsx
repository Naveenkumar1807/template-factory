import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";

export default function LocationSection() {
  const { contact, brand } = siteConfig;

  return (
    <section id="location" className="border-b border-hairline bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Address & Hours */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="inline-block h-2 w-6 bg-terracotta" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {contact.indexLabel}
                </span>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {contact.title}
              </h2>

              <address className="mt-6 space-y-1 not-italic text-base text-ink">
                <p className="font-semibold">{brand.name}</p>
                <p>{contact.addressLine1}</p>
                <p>{contact.addressLine2}</p>
                <p className="pt-1 font-mono text-xs text-cobalt">{contact.landmark}</p>
              </address>

              <div className="mt-6 space-y-3 border-y border-hairline py-5">
                {contact.hours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex flex-col justify-between gap-1 text-sm sm:flex-row sm:items-center"
                  >
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                      {entry.days}
                    </span>
                    <span className="text-muted">{entry.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={contact.phoneHref}
                  className="flex items-center gap-2.5 text-ink transition-colors hover:text-terracotta"
                >
                  <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 text-ink transition-colors hover:text-terracotta"
                >
                  <Mail className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={contact.maps.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-ink/25 bg-card px-5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <MapPin className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[360px] overflow-hidden border border-hairline bg-card">
              <iframe
                title={`${brand.name} location map — ${contact.addressLine1}`}
                src={contact.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0 lg:min-h-[460px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
