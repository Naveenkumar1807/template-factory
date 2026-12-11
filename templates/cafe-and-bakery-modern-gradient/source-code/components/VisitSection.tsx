import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function VisitSection() {
  const { contact, brand } = siteConfig;
  const quickChatUrl = buildWhatsAppLink(contact.whatsappDefaultMessage);

  return (
    <section
      id="visit"
      className="border-t border-border/80 bg-surface/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[2rem] border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-jaggery">
                Visit the Bakehouse
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {brand.neighbourhood}
              </h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-cinnamon"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">
                      {contact.addressLine1}
                    </p>
                    <p className="text-muted">{contact.addressLine2}</p>
                    <p className="text-muted">{contact.cityPin}</p>
                    <p className="mt-1 text-xs text-muted/90">
                      {contact.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-jaggery"
                    aria-hidden="true"
                  />
                  <div className="w-full space-y-1.5">
                    {contact.hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <span className="font-medium text-ink">
                          {entry.days}
                        </span>
                        <span className="font-mono text-xs text-muted">
                          {entry.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-border/70 pt-4">
                  <a
                    href={`tel:${contact.phoneDisplay.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-ink"
                  >
                    <Phone className="h-4 w-4 text-roseberry" aria-hidden="true" />
                    <span className="font-mono text-xs">
                      {contact.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-ink"
                  >
                    <Mail className="h-4 w-4 text-roseberry" aria-hidden="true" />
                    <span className="font-mono text-xs">{contact.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={quickChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-bg-warm inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {contact.whatsappDisplay}</span>
              </a>

              <a
                href={contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-jaggery/60"
              >
                <span>Open Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm lg:col-span-7">
            <iframe
              title={`Google Maps location for ${brand.name} in ${brand.neighbourhood}`}
              src={contact.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
