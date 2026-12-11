import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function LocationSection() {
  const { contact, brand } = siteConfig;

  return (
    <section
      id="visit"
      className="relative overflow-hidden border-b hairline bg-[var(--color-surface-alt)] aurora-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="glass-card flex min-w-0 flex-col justify-between rounded-[2rem] p-6 sm:rounded-[2.25rem] sm:p-9 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
                06 / {contact.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl">
                {contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {contact.subtitle}
              </p>

              <dl className="mt-7 divide-y hairline border-y hairline text-sm">
                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Address
                  </dt>
                  <dd className="text-[var(--color-text)] sm:col-span-2">
                    <p className="font-medium">{contact.addressLine1}</p>
                    <p className="text-[var(--color-muted)]">
                      {contact.addressLine2}
                    </p>
                    <p className="text-[var(--color-muted)]">
                      {contact.cityStatePin}
                    </p>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Hours
                  </dt>
                  <dd className="space-y-1 text-[var(--color-text)] sm:col-span-2">
                    {contact.hours.map((slot) => (
                      <p key={slot.days}>
                        <span className="font-medium">{slot.days}:</span>{" "}
                        <span className="text-[var(--color-muted)]">
                          {slot.time}
                        </span>
                      </p>
                    ))}
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Concierge
                  </dt>
                  <dd className="space-y-1 sm:col-span-2">
                    <a
                      href={contact.phoneHref}
                      className="block font-mono text-xs text-[var(--color-text)] hover:text-[var(--color-primary)]"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block break-all text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)]"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-3 sm:gap-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    Valet
                  </dt>
                  <dd className="text-xs leading-relaxed text-[var(--color-muted)] sm:col-span-2">
                    {contact.parkingNote}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-terracotta inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] shadow-md transition hover:opacity-95"
              >
                <span>Concierge Chat</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill-muted inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-text)] transition hover:border-[var(--color-primary)]"
              >
                <span>{contact.directionsLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="glass-card min-w-0 overflow-hidden rounded-[2rem] p-3 sm:rounded-[2.25rem] lg:col-span-7">
            <iframe
              title={`Map to ${brand.name}`}
              src={contact.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full rounded-[1.5rem] border-0 grayscale-[20%] transition duration-500 hover:grayscale-0 sm:h-[420px] sm:rounded-[1.75rem] lg:h-full lg:min-h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
