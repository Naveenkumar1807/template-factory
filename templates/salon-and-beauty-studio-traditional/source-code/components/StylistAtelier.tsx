import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

export function StylistAtelier() {
  const { stylists } = siteConfig;
  const featured =
    stylists.profiles.find((p) => p.featured) ?? stylists.profiles[0];
  const guild = stylists.profiles.filter((p) => p.id !== featured.id);

  return (
    <section
      id="stylists"
      aria-labelledby="stylists-title"
      className="bg-surface/55 py-20 sm:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-accent mb-3">
              {stylists.eyebrow}
            </p>
            <h2
              id="stylists-title"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ink"
            >
              {stylists.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {stylists.subtitle}
            </p>
          </div>

          {/* Featured Principal Director Spread */}
          <article className="mt-12 rounded-3xl bg-card shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[380px] bg-surface">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-accent">
                  <span>Principal Atelier Chair</span>
                  <span className="text-muted">{featured.experience}</span>
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
                    {featured.name}
                  </h3>
                  <p className="font-display italic text-lg text-muted mt-1">
                    {featured.role}
                  </p>
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-ink/90 max-w-2xl">
                  {featured.bio}
                </p>
              </div>

              <div className="pt-6 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted">
                    Signature Craft · {featured.languages}
                  </p>
                  <p className="text-base font-semibold text-ink">
                    {featured.signatureRitual}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Namaste ${siteConfig.brand.name}, I would like to request a consultation with ${featured.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-accentInk text-sm font-semibold hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Consult {featured.name.split(" ")[0]}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Guild Artisans Trio */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {guild.map((artisan) => (
              <article
                key={artisan.id}
                className="rounded-3xl bg-card shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full bg-surface">
                    <Image
                      src={artisan.image}
                      alt={artisan.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-semibold text-accent">
                      {artisan.experience}
                    </p>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-ink">
                        {artisan.name}
                      </h3>
                      <p className="font-display italic text-base text-muted">
                        {artisan.role}
                      </p>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                      {artisan.bio}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-surface/50 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-muted truncate">
                      {artisan.languages}
                    </p>
                    <p className="text-sm font-medium text-ink truncate">
                      {artisan.signatureRitual}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste ${siteConfig.brand.name}, I would like to book with ${artisan.name} for ${artisan.signatureRitual}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Consult ${artisan.name} on WhatsApp`}
                    className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-card text-ink hover:bg-accent hover:text-accentInk transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
