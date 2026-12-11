import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

export function StylistAtelier() {
  const { stylists } = siteConfig;
  const featured = stylists.profiles.find((p) => p.featured) ?? stylists.profiles[0];
  const guild = stylists.profiles.filter((p) => p.id !== featured.id);

  return (
    <section
      id="stylists"
      aria-labelledby="stylists-title"
      className="border-b border-border bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs tracking-[0.2em] text-accent">
              {stylists.sectionIndex}
            </span>
            <span className="h-[1px] w-10 bg-border" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              {stylists.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-border">
            <div className="lg:col-span-6">
              <h2
                id="stylists-title"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-ink"
              >
                {stylists.title}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {stylists.subtitle}
              </p>
            </div>
          </div>

          {/* Featured Principal Director Spread */}
          <article className="mt-10 border border-border bg-surface/50 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border bg-plum/10 p-4 flex items-center justify-center">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                width={480}
                height={600}
                className="w-full max-w-[300px] h-auto object-cover border border-border/80"
              />
            </div>

            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  <span>Principal Atelier Chair</span>
                  <span className="text-muted">{featured.experience}</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                    {featured.name}
                  </h3>
                  <p className="font-display italic text-base sm:text-lg text-muted mt-1">
                    {featured.role}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-ink/90 max-w-2xl">
                  {featured.bio}
                </p>
              </div>

              <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Signature Craft · {featured.languages}
                  </p>
                  <p className="text-sm font-medium text-ink">
                    {featured.signatureRitual}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Namaste ${siteConfig.brand.name}, I would like to request a consultation with ${featured.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-accentInk font-mono text-[11px] uppercase tracking-[0.14em] hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Consult {featured.name.split(" ")[0]}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Staggered Guild Trio */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {guild.map((artisan, idx) => (
              <article
                key={artisan.id}
                className={`border border-border bg-card flex flex-col justify-between ${
                  idx === 1 ? "md:translate-y-4" : ""
                }`}
              >
                <div>
                  <div className="p-4 border-b border-border bg-surface/60">
                    <Image
                      src={artisan.image}
                      alt={artisan.imageAlt}
                      width={480}
                      height={560}
                      className="w-full h-auto object-cover border border-border/60"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                      {artisan.experience}
                    </p>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {artisan.name}
                      </h3>
                      <p className="font-display italic text-sm text-muted">
                        {artisan.role}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-muted">
                      {artisan.bio}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-border bg-surface/30 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted truncate">
                      {artisan.languages}
                    </p>
                    <p className="text-xs font-medium text-ink truncate">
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
                    className="shrink-0 inline-flex items-center justify-center w-9 h-9 border border-border text-ink hover:bg-accent hover:text-accentInk hover:border-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
