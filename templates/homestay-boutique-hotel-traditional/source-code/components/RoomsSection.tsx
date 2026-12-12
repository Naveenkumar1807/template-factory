"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import { siteConfig, type RoomCategory, type RoomItem } from "@/site.config";
import { Reveal } from "./Reveal";
import { formatInr } from "./whatsapp";

interface RoomsSectionProps {
  onSelectRoom: (roomId: string) => void;
}

export function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  const { rooms } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState<"All" | RoomCategory>(
    "All"
  );
  const [dossierRoom, setDossierRoom] = useState<RoomItem | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const filteredRooms =
    selectedCategory === "All"
      ? rooms.items
      : rooms.items.filter((room) => room.category === selectedCategory);

  const handleEnquire = (room: RoomItem) => {
    setDossierRoom(null);
    onSelectRoom(room.id);
    const target = document.getElementById("enquiry");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollSlider = (direction: "prev" | "next") => {
    const el = sliderRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.85;
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!dossierRoom) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDossierRoom(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dossierRoom]);

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="bg-canvas py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2
                id="rooms-heading"
                className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                {rooms.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {rooms.intro}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter suites by wing"
              className="flex flex-wrap gap-2"
            >
              {rooms.categories.map((category) => {
                const active = category === selectedCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-indigo text-white"
                        : "border border-hairline bg-surface/70 text-ink hover:border-indigo hover:text-indigo"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Mobile slider controls */}
        <div className="mt-8 flex items-center justify-between md:hidden">
          <span className="text-sm text-muted">
            Swipe or tap arrows to browse suites
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlider("prev")}
              aria-label="Scroll suites left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("next")}
              aria-label="Scroll suites right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile horizontal snap slider / Desktop grid */}
        <div
          ref={sliderRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:mt-12 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0 lg:grid-cols-3"
        >
          {filteredRooms.map((room, index) => {
            const isFeatured =
              selectedCategory === "All" && index === 0 && filteredRooms.length >= 4;

            return (
              <article
                key={room.id}
                className={`group flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-3xl border border-hairline bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0 md:w-auto ${
                  isFeatured ? "md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-surface ${
                    isFeatured
                      ? "aspect-[16/10] rounded-t-3xl lg:col-span-7 lg:aspect-auto lg:min-h-[420px] lg:rounded-l-3xl lg:rounded-tr-none"
                      : "aspect-[16/11] rounded-t-3xl"
                  }`}
                >
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    fill
                    sizes={
                      isFeatured
                        ? "(max-width: 768px) 85vw, 55vw"
                        : "(max-width: 768px) 85vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isFeatured ? "lg:col-span-5" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium text-indigo">
                        {room.wing}
                      </span>
                      <span className="font-display text-xl tabular-nums text-ink">
                        {formatInr(room.ratePerNightInr)}
                        <span className="font-sans text-sm text-muted">
                          {" "}
                          / night
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-normal text-ink">
                      {room.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {room.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-hairline/80 pt-4 text-sm text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2
                          className="h-4 w-4 text-indigo"
                          aria-hidden="true"
                        />
                        {room.areaSqFt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users
                          className="h-4 w-4 text-indigo"
                          aria-hidden="true"
                        />
                        {room.occupancy}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble
                          className="h-4 w-4 text-indigo"
                          aria-hidden="true"
                        />
                        {room.bedType}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleEnquire(room)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-indigo px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teak"
                    >
                      {rooms.selectCta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDossierRoom(room)}
                      className="inline-flex items-center justify-center rounded-full border border-hairline bg-surface/70 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-indigo hover:text-indigo"
                    >
                      {rooms.dossierCta}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-muted">{rooms.taxNote}</p>
      </div>

      {/* Interactive Suite Dossier & Availability Modal */}
      {dossierRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setDossierRoom(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-hairline bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-surface">
              <Image
                src={dossierRoom.image}
                alt={dossierRoom.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setDossierRoom(null)}
                aria-label="Close suite dossier"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-canvas/90 text-ink shadow-md transition-colors hover:bg-indigo hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="text-sm font-medium text-indigo">
                    {dossierRoom.category} · {dossierRoom.wing}
                  </p>
                  <h3
                    id="dossier-title"
                    className="mt-1 font-display text-3xl font-normal text-ink"
                  >
                    {dossierRoom.name}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-display text-2xl tabular-nums text-ink">
                    {formatInr(dossierRoom.ratePerNightInr)}
                    <span className="font-sans text-sm text-muted">
                      {" "}
                      / weekday night
                    </span>
                  </p>
                  <p className="text-sm text-muted tabular-nums">
                    Weekend retreat: {formatInr(dossierRoom.weekendRateInr)} / night
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-muted">
                {dossierRoom.dossierNote}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-surface/75 p-4 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-muted">Area</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {dossierRoom.areaSqFt}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Guests</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {dossierRoom.occupancy}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Bedding</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {dossierRoom.bedType}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Aspect</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {dossierRoom.view}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-ink">
                    Architectural Details
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-muted">
                    {dossierRoom.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-indigo"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-ink">
                    Included Comforts
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {dossierRoom.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-full border border-hairline bg-surface/70 px-3.5 py-1.5 text-sm text-ink"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-hairline pt-6">
                <button
                  type="button"
                  onClick={() => setDossierRoom(null)}
                  className="rounded-full border border-hairline px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-indigo"
                >
                  Close Dossier
                </button>
                <button
                  type="button"
                  onClick={() => handleEnquire(dossierRoom)}
                  className="inline-flex items-center gap-2 rounded-full bg-indigo px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teak"
                >
                  Reserve {dossierRoom.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
