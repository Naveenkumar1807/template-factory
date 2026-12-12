"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Expand,
  Languages,
  X,
} from "lucide-react";
import { siteConfig, type TrainerProfile } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

function coachWhatsAppUrl(coach: TrainerProfile) {
  return buildWhatsAppUrl(
    `Hi PaceLab Athletic! I'd like to book an intro assessment or class with Coach ${coach.name}.`
  );
}

export function GalleryAndTrainers() {
  const { coaches } = siteConfig;
  const featuredCoach = coaches.roster.find((c) => c.featured) ?? coaches.roster[0];
  const otherCoaches = coaches.roster.filter((c) => c.id !== featuredCoach.id);
  const gallery = coaches.gallery;

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setTimeout(() => {
      lastFocusedRef.current?.focus();
    }, 0);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.length) % gallery.length
    );
  }, [gallery.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
  }, [gallery.length]);

  const openLightbox = (index: number, trigger: HTMLElement) => {
    lastFocusedRef.current = trigger;
    setLightboxIndex(index);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? gallery[lightboxIndex] : null;

  return (
    <section
      id="coaches"
      className="border-b border-border bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Coaching Roster Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                {coaches.sectionLabel}
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {coaches.heading}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-5">
              {coaches.subheading}
            </p>
          </div>
        </Reveal>

        {/* Featured Head Coach Spotlight */}
        <Reveal className="mt-14">
          <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-12">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[460px]">
              <Image
                src={featuredCoach.image}
                alt={featuredCoach.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <span className="text-sm font-semibold text-accent">
                    Head Coach · {featuredCoach.specialtyTag}
                  </span>
                  <span className="text-sm font-semibold text-ink tabular-nums">
                    {featuredCoach.experienceYears} yrs · {featuredCoach.signatureStatValue}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {featuredCoach.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted">
                  {featuredCoach.role}
                </p>

                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                  {featuredCoach.bio}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-surface p-5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <Award className="h-4 w-4 text-accent" />
                      Credentials
                    </span>
                    <ul className="mt-2.5 space-y-1 text-sm text-muted">
                      {featuredCoach.certifications.map((cert) => (
                        <li key={cert}>{cert}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-surface p-5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                      <Languages className="h-4 w-4 text-accent" />
                      Languages
                    </span>
                    <p className="mt-2.5 text-sm text-muted">
                      {featuredCoach.languages.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                <span className="text-sm text-muted">
                  1-on-1 & group coaching slots open
                </span>
                <a
                  href={coachWhatsAppUrl(featuredCoach)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accentInk transition-colors hover:bg-accentHover"
                >
                  <span>Train with {featuredCoach.name.split(" ")[0]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Specialist Coaches */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {otherCoaches.map((coach, idx) => (
            <Reveal
              key={coach.id}
              delayMs={idx * 90}
              className={idx === 1 ? "md:mt-8" : ""}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-transform duration-300 hover:-translate-y-1 sm:grid sm:grid-cols-12">
                <div className="relative aspect-[3/4] overflow-hidden bg-surface sm:col-span-5 sm:aspect-auto sm:min-h-[340px]">
                  <Image
                    src={coach.image}
                    alt={coach.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 24vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent tabular-nums">
                      {coach.experienceYears} yrs exp · {coach.signatureStatValue}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink">
                      {coach.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted">{coach.role}</p>
                    <p className="mt-4 text-base leading-relaxed text-muted">
                      {coach.bio}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border pt-4">
                    <p className="text-xs font-medium text-muted">
                      {coach.certifications.join(" · ")}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-sm text-muted">
                        {coach.languages.join(" · ")}
                      </span>
                      <a
                        href={coachWhatsAppUrl(coach)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-accent"
                      >
                        <span>Book</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Studio Photography Gallery + Keyboard Lightbox */}
        <div className="mt-24 border-t border-border pt-20 lg:mt-28">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h3 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {coaches.galleryHeading}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-muted lg:col-span-5">
                {coaches.gallerySubheading}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {gallery.map((photo, index) => {
              const spanClass =
                index === 0
                  ? "lg:col-span-7 aspect-[16/10]"
                  : index === 1
                  ? "lg:col-span-5 aspect-[16/10]"
                  : "lg:col-span-4 aspect-[4/3]";

              return (
                <Reveal
                  key={photo.id}
                  delayMs={index * 60}
                  className={
                    index === 0
                      ? "lg:col-span-7"
                      : index === 1
                      ? "lg:col-span-5"
                      : "lg:col-span-4"
                  }
                >
                  <button
                    type="button"
                    onClick={(e) => openLightbox(index, e.currentTarget)}
                    aria-label={`Open full-screen photo: ${photo.title}`}
                    className={`group relative block w-full overflow-hidden rounded-2xl bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${spanClass}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/80 via-[#0D0F14]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                      <div>
                        <p className="font-display text-lg font-bold text-[#FAF8F4]">
                          {photo.title}
                        </p>
                        <p className="mt-0.5 text-sm text-[#E5E2DC]">
                          {photo.caption}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF8F4]/15 text-[#FAF8F4] backdrop-blur-sm transition-colors group-hover:bg-accent group-hover:text-accentInk">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Studio gallery: ${activePhoto.title}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0F14]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#141720] text-[#FAF8F4] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="font-display text-lg font-bold">{activePhoto.title}</p>
                <p className="text-sm text-[#9CA3AF]">
                  {lightboxIndex + 1} of {gallery.length} · Use Left/Right arrows or Escape
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#FAF8F4] transition-colors hover:bg-accent hover:text-accentInk focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#0D0F14]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0D0F14]/75 text-[#FAF8F4] transition-colors hover:bg-accent hover:text-accentInk focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#0D0F14]/75 text-[#FAF8F4] transition-colors hover:bg-accent hover:text-accentInk focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 px-5 py-4 sm:px-6">
              <p className="text-base text-[#E5E2DC]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
