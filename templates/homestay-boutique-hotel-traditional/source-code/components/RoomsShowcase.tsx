"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, BedDouble, Maximize2, Users } from "lucide-react";
import { siteConfig, type RoomCategory, type RoomItem } from "@/site.config";
import { formatInr } from "./whatsapp";

interface RoomsShowcaseProps {
  onSelectRoom: (roomId: string) => void;
}

export function RoomsShowcase({ onSelectRoom }: RoomsShowcaseProps) {
  const { rooms } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState<"All" | RoomCategory>("All");

  const filteredRooms =
    selectedCategory === "All"
      ? rooms.items
      : rooms.items.filter((room) => room.category === selectedCategory);

  const featuredRoom =
    filteredRooms.find((r) => r.featured) ?? filteredRooms[0];
  const remainingRooms = filteredRooms.filter((r) => r.id !== featuredRoom?.id);

  const handleEnquire = (room: RoomItem) => {
    onSelectRoom(room.id);
    const target = document.getElementById("enquiry");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="border-b border-hairline bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass">
              {rooms.sectionCode}
            </p>
            <h2
              id="rooms-heading"
              className="mt-4 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl"
            >
              {rooms.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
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
                  className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-indigo bg-indigo text-white"
                      : "border-hairline bg-surface/60 text-ink hover:border-brass"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Wide Split Suite */}
        {featuredRoom && (
          <article className="mt-10 grid grid-cols-1 border border-hairline bg-card lg:grid-cols-12">
            <div className="relative min-h-[280px] border-b border-hairline bg-surface sm:min-h-[380px] lg:col-span-7 lg:border-b-0 lg:border-r">
              <Image
                src={featuredRoom.image}
                alt={featuredRoom.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 border border-brass/70 bg-canvas/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                {featuredRoom.wing}
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
                    {featuredRoom.category}
                  </span>
                  <span className="font-mono text-lg font-medium tabular-nums text-ink">
                    {formatInr(featuredRoom.ratePerNightInr)}
                    <span className="text-xs font-normal text-muted"> / night</span>
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-normal text-ink sm:text-3xl">
                  {featuredRoom.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {featuredRoom.summary}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-hairline py-4 font-mono text-xs">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-muted">
                      Area
                    </dt>
                    <dd className="mt-1 text-ink">{featuredRoom.areaSqFt}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-muted">
                      Guests
                    </dt>
                    <dd className="mt-1 text-ink">{featuredRoom.occupancy}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-muted">
                      View
                    </dt>
                    <dd className="mt-1 text-ink">{featuredRoom.view}</dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2 text-sm text-ink">
                  {featuredRoom.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-sindoor"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleEnquire(featuredRoom)}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-indigo px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-sindoor"
              >
                {rooms.selectCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}

        {/* Secondary Chambers in Asymmetric Two-Column Ledger */}
        {remainingRooms.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {remainingRooms.map((room) => (
              <article
                key={room.id}
                className="flex flex-col justify-between border border-hairline bg-card"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-surface">
                    <Image
                      src={room.image}
                      alt={room.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 border border-brass/70 bg-canvas/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                      {room.wing}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
                        {room.category}
                      </span>
                      <span className="font-mono text-base font-medium tabular-nums text-ink">
                        {formatInr(room.ratePerNightInr)}
                        <span className="text-xs font-normal text-muted"> / night</span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-normal text-ink">
                      {room.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {room.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-hairline py-3 font-mono text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                        {room.areaSqFt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                        {room.occupancy}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                        {room.bedType}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                  <button
                    type="button"
                    onClick={() => handleEnquire(room)}
                    className="inline-flex w-full items-center justify-between border border-ink/25 bg-surface/60 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-indigo hover:bg-indigo hover:text-white"
                  >
                    <span>{rooms.selectCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 font-mono text-xs text-muted">{rooms.taxNote}</p>
      </div>
    </section>
  );
}
