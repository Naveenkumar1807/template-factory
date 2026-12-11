import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/site.config";

export function LocationSection() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.defaultWhatsappMessage
  )}`;

  return (
    <section id="location" className="border-b border-hairline bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Kitchen Details & Serviceable Zones */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-crimson">
                {siteConfig.location.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                {siteConfig.location.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {siteConfig.location.description}
              </p>

              {/* Serviceable Delivery Zones */}
              <div className="mt-6 border border-hairline bg-surface p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  35–40 Min Express Delivery Zones
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {siteConfig.location.serviceableAreas.map((area) => (
                    <span
                      key={area}
                      className="border border-hairline bg-card px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Address & Hours */}
              <div className="mt-6 space-y-4 border-t border-hairline pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-crimson"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">
                      Takeaway &amp; Dispatch Counter
                    </p>
                    {siteConfig.contact.addressLines.map((line) => (
                      <p key={line} className="text-muted">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink">Kitchen Hours</p>
                    {siteConfig.contact.hours.map((slot) => (
                      <p key={slot.days} className="text-muted">
                        <span className="font-medium text-ink">{slot.days}:</span>{" "}
                        {slot.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-leaf px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 border border-hairline bg-card px-4 py-2.5 font-mono text-xs font-bold text-ink transition hover:border-ink"
              >
                <Phone className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a
                href={siteConfig.location.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-hairline bg-card px-3.5 py-2.5 font-mono text-xs text-muted transition hover:border-ink hover:text-ink"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Right: Google Maps Embed */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[360px] border border-hairline bg-card p-2">
              <iframe
                title={`${siteConfig.brand.name} Google Maps Location`}
                src={siteConfig.location.googleMapsEmbedUrl}
                className="h-full min-h-[344px] w-full border-0 grayscale-[25%] contrast-[1.04]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
