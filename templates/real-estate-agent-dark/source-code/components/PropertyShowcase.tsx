"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  PropertyCategory,
  PropertyConfigType,
  PropertyListing,
  siteConfig,
} from "@/site.config";
import { formatLakhs } from "@/lib/format";
import { BentoTile } from "./BentoTile";
import { Reveal } from "./Reveal";

const CATEGORIES: PropertyCategory[] = [
  "All",
  "Sea-View Residences",
  "Penthouses",
  "Alibaug Villas",
  "BKC Commercial",
];

const CONFIGS: PropertyConfigType[] = [
  "All",
  "2 BHK",
  "3 BHK",
  "4 BHK+",
  "Villa / Plot",
  "Grade-A Floor",
];

type BudgetRange = "all" | "under-10" | "10-to-18" | "above-18";
type SortOption = "featured" | "price-asc" | "price-desc" | "area-desc";

interface PropertyShowcaseProps {
  selectedCategory: PropertyCategory;
  onCategoryChange: (cat: PropertyCategory) => void;
  onSelectMandate: (property: PropertyListing) => void;
  onPrefillEmi: (property: PropertyListing) => void;
  onRequestTour: (property: PropertyListing) => void;
}

export function PropertyShowcase({
  selectedCategory,
  onCategoryChange,
  onSelectMandate,
  onPrefillEmi,
  onRequestTour,
}: PropertyShowcaseProps) {
  const [selectedConfig, setSelectedConfig] = useState<PropertyConfigType>("All");
  const [budgetRange, setBudgetRange] = useState<BudgetRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [query, setQuery] = useState("");
  const sliderRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = siteConfig.properties.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedConfig !== "All" && item.configuration !== selectedConfig) {
        return false;
      }
      if (budgetRange === "under-10" && item.priceLakhs >= 1000) return false;
      if (
        budgetRange === "10-to-18" &&
        (item.priceLakhs < 1000 || item.priceLakhs > 1800)
      ) {
        return false;
      }
      if (budgetRange === "above-18" && item.priceLakhs <= 1800) return false;

      if (q) {
        const hay =
          `${item.title} ${item.locality} ${item.mandateCode} ${item.reraId} ${item.configuration}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceLakhs - b.priceLakhs;
      if (sortBy === "price-desc") return b.priceLakhs - a.priceLakhs;
      if (sortBy === "area-desc") return b.carpetAreaSqFt - a.carpetAreaSqFt;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedCategory, selectedConfig, budgetRange, sortBy, query]);

  const resetFilters = () => {
    onCategoryChange("All");
    setSelectedConfig("All");
    setBudgetRange("all");
    setSortBy("featured");
    setQuery("");
  };

  const scrollMobileSlider = (dir: "prev" | "next") => {
    const container = sliderRef.current;
    if (!container) return;
    const step = Math.max(280, container.clientWidth * 0.85);
    container.scrollBy({
      left: dir === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="mandates"
      aria-labelledby="mandates-heading"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-copper">Active Inventory</p>
            <h2
              id="mandates-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Curated Property Mandates
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted">
            Filter by corridor, layout, or budget bracket. Every listing displays verified
            RERA carpet area and links directly to the EMI desk.
          </p>
        </div>

        {/* Filter Control Bar */}
        <div className="mt-8 space-y-4 rounded-2xl border border-hairline bg-surface p-4 sm:p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Property categories"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCategoryChange(cat)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-copper text-white"
                        : "border border-hairline bg-elevated text-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Worli, Bandra, RERA ID..."
                aria-label="Search property mandates"
                className="w-full rounded-xl border border-hairline bg-canvas py-2.5 pl-10 pr-3.5 text-sm text-ink placeholder:text-muted focus:border-copper focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-hairline pt-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Layout:
              </span>
              {CONFIGS.map((cfg) => (
                <button
                  key={cfg}
                  type="button"
                  onClick={() => setSelectedConfig(cfg)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedConfig === cfg
                      ? "bg-copper text-white"
                      : "bg-elevated text-muted hover:text-ink"
                  }`}
                >
                  {cfg}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by budget"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value as BudgetRange)}
                className="rounded-xl border border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink focus:border-copper focus:outline-none"
              >
                <option value="all">Budget: All Brackets</option>
                <option value="under-10">Under ₹10 Cr</option>
                <option value="10-to-18">₹10 Cr – ₹18 Cr</option>
                <option value="above-18">₹18 Cr+</option>
              </select>

              <select
                aria-label="Sort property listings"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-hairline bg-canvas px-3.5 py-2 text-xs font-medium text-ink focus:border-copper focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Carpet Area: Largest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count + Mobile Slider Controls */}
        <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted">
          <span className="tabular-nums">
            Showing {filtered.length} of {siteConfig.properties.length} vetted mandates
          </span>

          <div className="flex items-center gap-3">
            {(selectedCategory !== "All" ||
              selectedConfig !== "All" ||
              budgetRange !== "all" ||
              query) && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-semibold text-copper hover:underline"
              >
                Reset filters
              </button>
            )}

            {filtered.length > 1 && (
              <div className="flex items-center gap-1.5 md:hidden">
                <button
                  type="button"
                  onClick={() => scrollMobileSlider("prev")}
                  aria-label="Previous property mandate"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-surface text-ink"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMobileSlider("next")}
                  aria-label="Next property mandate"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-surface text-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Property Cards: Horizontal Slider on Mobile, Asymmetric Bento Grid on Tablet/Desktop */}
        {filtered.length === 0 ? (
          <BentoTile className="mt-6 p-10 text-center">
            <p className="font-display text-xl font-bold text-ink">
              No mandates match that exact filter combination.
            </p>
            <p className="mt-2 text-base text-muted">
              Clear filters or enquire directly for off-market inventory in South Mumbai
              and Bandra.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-copper px-5 py-2.5 text-sm font-semibold text-white"
            >
              Show All Mandates
            </button>
          </BentoTile>
        ) : (
          <div
            ref={sliderRef}
            className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3"
          >
            {filtered.map((property, idx) => {
              const isLeadSpread = idx === 0 && filtered.length >= 3;
              const ratePerSqFt = Math.round(
                (property.priceLakhs * 100000) / property.carpetAreaSqFt
              );

              return (
                <BentoTile
                  key={property.id}
                  className={`w-[86vw] shrink-0 snap-start transition-transform duration-300 hover:-translate-y-0.5 sm:w-[70vw] md:w-auto ${
                    isLeadSpread ? "md:col-span-2" : "md:col-span-1"
                  }`}
                >
                  <article
                    className={`flex h-full flex-col ${
                      isLeadSpread ? "lg:grid lg:grid-cols-12" : ""
                    }`}
                  >
                    {/* Large Rounded Photography */}
                    <div
                      className={`relative overflow-hidden bg-elevated ${
                        isLeadSpread
                          ? "m-3 rounded-xl lg:col-span-7 lg:min-h-[320px]"
                          : "m-3 h-60 rounded-xl"
                      }`}
                    >
                      <img
                        src={property.image}
                        alt={property.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                        {property.badge && (
                          <span className="rounded-lg bg-copper px-2.5 py-1 text-xs font-semibold text-white shadow">
                            {property.badge}
                          </span>
                        )}
                        <span className="rounded-lg bg-[#0A0D12]/80 px-2.5 py-1 text-xs font-medium text-[#EDF2F7] backdrop-blur-sm">
                          {property.configuration}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div
                      className={`flex flex-1 flex-col justify-between p-5 pt-2 sm:p-6 sm:pt-3 ${
                        isLeadSpread ? "lg:col-span-5 lg:pt-6" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper">
                            <MapPin className="h-3.5 w-3.5" />
                            {property.locality}
                          </span>
                          <span className="text-xs font-medium text-muted tabular-nums">
                            {property.mandateCode}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                          {property.title}
                        </h3>

                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">
                          {property.summary}
                        </p>

                        {/* Clean Architectural Pricing & Area Matrix */}
                        <div className="mt-5 grid grid-cols-2 gap-3 border-y border-hairline py-4">
                          <div>
                            <span className="block text-xs text-muted">Asking Price</span>
                            <span className="mt-0.5 block font-display text-xl font-bold text-ink tabular-nums">
                              {formatLakhs(property.priceLakhs)}
                            </span>
                          </div>
                          <div>
                            <span className="block text-xs text-muted">RERA Carpet</span>
                            <span className="mt-0.5 block text-sm font-semibold text-ink tabular-nums">
                              {property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft
                            </span>
                            <span className="block text-xs text-muted tabular-nums">
                              ₹{ratePerSqFt.toLocaleString("en-IN")}/sq.ft
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 text-xs text-muted">
                          <span className="font-semibold text-ink">Possession:</span>{" "}
                          {property.possession} · {property.facing}
                        </p>
                      </div>

                      {/* Card Actions */}
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectMandate(property)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper"
                        >
                          <span>Dossier</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-copper" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onPrefillEmi(property)}
                          title="Model EMI for this property"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper"
                        >
                          <Calculator className="h-3.5 w-3.5 text-copper" />
                          <span>EMI</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onRequestTour(property)}
                          className="inline-flex items-center justify-center rounded-xl bg-copper px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </article>
                </BentoTile>
              );
            })}
          </div>
        )}
      </Reveal>
    </section>
  );
}
