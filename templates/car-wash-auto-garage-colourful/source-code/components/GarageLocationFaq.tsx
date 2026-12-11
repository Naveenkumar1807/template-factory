"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin, Navigation, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";

export function GarageLocationFaq() {
  const { reviews, faq, contact } = siteConfig;
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* Driver Reviews Strip */}
      <section className="border-b border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-coral">
            {reviews.eyebrow}
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {reviews.heading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.items.map((rev) => {
              const barColor =
                rev.accent === "coral"
                  ? "bg-coral"
                  : rev.accent === "cobalt"
                  ? "bg-cobalt"
                  : "bg-aqua";
              const pillColor =
                rev.accent === "coral"
                  ? "bg-coral/10 text-coral"
                  : rev.accent === "cobalt"
                  ? "bg-cobalt/10 text-cobalt"
                  : "bg-aqua/10 text-aqua";
              return (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-card shadow-sm"
                >
                  <div>
                    <div className={`h-1.5 w-full ${barColor}`} />
                    <div className="p-6">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${pillColor}`}
                      >
                        {rev.service}
                      </span>
                      <p className="mt-4 text-sm leading-relaxed text-ink/90">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line px-6 py-4">
                    <p className="font-display text-base font-bold text-ink">
                      {rev.ownerName}
                    </p>
                    <p className="font-mono text-xs text-muted">{rev.vehicle}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Split FAQ + Google Maps Garage Location */}
      <section id="location" className="border-b border-line bg-canvas py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Compact FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-cobalt">{faq.eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
              {faq.heading}
            </h2>

            <div className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
              {faq.items.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface/60"
                    >
                      <span className="font-display text-base font-semibold text-ink">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-coral transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-line bg-surface/40 px-5 py-4 text-sm leading-relaxed text-muted">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Google Maps Embed + Workshop Address */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-card shadow-md lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface/80 px-5 py-3.5">
              <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                <MapPin className="h-4 w-4 text-coral" />
                Visit Our Indiranagar Bays
              </span>
              <a
                href={contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Navigation className="h-3 w-3" />
                Get Directions
              </a>
            </div>

            <div className="relative h-64 w-full bg-surface sm:h-72">
              <iframe
                title={`${siteConfig.brand.name} Location Map`}
                src={contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-line p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-muted">Garage Address</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {contact.addressLine1}
                </p>
                <p className="text-xs text-muted">{contact.addressLine2}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted">
                  Hours &amp; Helpline
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <Clock className="h-3.5 w-3.5 text-cobalt" />
                  {contact.hours}
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-coral">
                  <Phone className="h-3.5 w-3.5" />
                  {contact.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
