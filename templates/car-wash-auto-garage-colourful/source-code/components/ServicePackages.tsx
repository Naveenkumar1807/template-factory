"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { siteConfig, type VehicleCategoryId } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface ServicePackagesProps {
  selectedVehicleId: VehicleCategoryId;
  onVehicleChange: (vehicleId: VehicleCategoryId) => void;
  onSelectPackage: (packageId: string, vehicleId: VehicleCategoryId) => void;
}

export function ServicePackages({
  selectedVehicleId,
  onVehicleChange,
  onSelectPackage,
}: ServicePackagesProps) {
  const { packages, priceList } = siteConfig;
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const activeVehicle =
    priceList.categories.find((c) => c.id === selectedVehicleId) ??
    priceList.categories[0];

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(packages.items.length - 1, index));
    setActiveSlide(clamped);
    const container = sliderRef.current;
    if (!container) return;
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
  };

  const handleSliderScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.firstElementChild?.clientWidth ?? 1;
    const index = Math.round(scrollLeft / Math.max(cardWidth, 1));
    if (index !== activeSlide && index >= 0 && index < packages.items.length) {
      setActiveSlide(index);
    }
  };

  return (
    <section
      id="packages"
      className="border-b border-line bg-canvas py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-coral">
                Service Packages
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                {packages.heading}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted">
              {packages.subheading}
            </p>
          </div>
        </Reveal>

        {/* Interactive Vehicle Category Switcher */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter package prices by vehicle category"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-line bg-surface p-1.5"
          >
            {priceList.categories.map((cat) => {
              const isActive = cat.id === selectedVehicleId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onVehicleChange(cat.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-coral text-white shadow-sm"
                      : "text-ink/80 hover:bg-card hover:text-ink"
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-muted">
            Showing GST-inclusive rates for{" "}
            <span className="font-semibold text-ink">{activeVehicle.label}</span>
          </p>
        </div>

        {/* Mobile Horizontal Slider Controls */}
        <div className="mt-6 flex items-center justify-between md:hidden">
          <div className="flex items-center gap-1.5">
            {packages.items.map((pkg, idx) => (
              <button
                key={pkg.id}
                type="button"
                aria-label={`View package ${idx + 1}: ${pkg.name}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeSlide === idx ? "w-6 bg-coral" : "w-2 bg-line"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous package"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === packages.items.length - 1}
              aria-label="Next package"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Snap Slider on Mobile -> Clean 2-Col Grid on Desktop */}
        <div
          ref={sliderRef}
          onScroll={handleSliderScroll}
          className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:mt-10 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0"
        >
          {packages.items.map((pkg, idx) => {
            const currentPrice = pkg.pricesByVehicle[selectedVehicleId];
            return (
              <Reveal
                key={pkg.id}
                delayMs={idx * 70}
                className="w-[86vw] shrink-0 snap-start sm:w-[70vw] md:w-auto"
              >
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                      <Image
                        src={pkg.image.src}
                        alt={pkg.image.alt}
                        width={1152}
                        height={864}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-canvas/90 px-3.5 py-1 text-xs font-semibold text-ink backdrop-blur-md">
                        {pkg.badge}
                      </span>
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
                        <span className="font-semibold text-coral">
                          {pkg.stepTag}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-coral" />
                          {pkg.duration}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-bold text-ink">
                          {pkg.name}
                        </h3>
                        <div className="text-right">
                          <span className="block text-xs font-medium text-muted">
                            {activeVehicle.shortLabel} rate
                          </span>
                          <span className="font-display text-2xl font-bold text-ink tabular-nums">
                            ₹{currentPrice.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-base leading-relaxed text-muted">
                        {pkg.tagline}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                        {pkg.includes.map((line) => (
                          <li
                            key={line}
                            className="flex items-start gap-3 text-sm text-ink/90"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral/12 text-coral">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface/60 px-6 py-4 sm:px-8">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
                      <ShieldCheck className="h-4 w-4 text-coral" />
                      {pkg.warranty}
                    </span>

                    <a
                      href="#booking"
                      onClick={() => onSelectPackage(pkg.id, selectedVehicleId)}
                      className="inline-flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                    >
                      Select Package
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
