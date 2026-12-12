"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig, type TreatmentItem } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/format";
import { useEnquiry } from "./EnquiryProvider";
import { Reveal } from "./Reveal";

export function TreatmentSlider() {
  const { treatments } = siteConfig;
  const { prefillAndScroll } = useEnquiry();

  const [selectedCategory, setSelectedCategory] = useState<string>(
    treatments.categories[0] ?? "All"
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [modalItem, setModalItem] = useState<TreatmentItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") {
      return treatments.items;
    }
    return treatments.items.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory, treatments.items]);

  const scrollToSlide = (nextIndex: number) => {
    if (filteredItems.length === 0) return;
    const bounded = (nextIndex + filteredItems.length) % filteredItems.length;
    setActiveIndex(bounded);

    const container = trackRef.current;
    if (!container) return;
    const card = container.children[bounded] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!modalItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalItem(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalItem]);

  const handleReserveRitual = (item: TreatmentItem) => {
    setModalItem(null);
    prefillAndScroll({
      enquiryType: "ritual",
      guestMode: "solo",
      selectionName: `${item.title} (${item.duration} · ${formatInr(item.priceInr)})`,
      notes: `Preferred ritual: ${item.title} (${item.category}).`,
    });
  };

  return (
    <section
      id="treatments"
      className="border-b hairline bg-[var(--color-bg)] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                01 · {treatments.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]">
                {treatments.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
                {treatments.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:hidden">
              <span className="text-xs font-medium text-[var(--color-muted)]">
                0{activeIndex + 1} / 0{filteredItems.length}
              </span>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                aria-label="Previous treatment"
                className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                aria-label="Next treatment"
                className="glass-card inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Treatment categories"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {treatments.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                    isActive
                      ? "btn-terracotta shadow-md"
                      : "glass-pill-muted text-[var(--color-muted)] hover:text-[var(--color-text)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Curated rituals showcase"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollToSlide(activeIndex + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollToSlide(activeIndex - 1);
            }
          }}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3"
        >
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              onMouseEnter={() => setActiveIndex(idx)}
              className="group flex w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2rem] bg-[var(--color-surface)] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[68%] md:w-auto"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setModalItem(item)}
                  aria-label={`Inspect details for ${item.title}`}
                  className="relative block h-64 w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={720}
                    height={520}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div className="absolute left-5 top-5">
                    <span className="rounded-full bg-black/50 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-medium backdrop-blur-md">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span className="font-serif text-2xl font-normal">
                      {formatInr(item.priceInr)}
                    </span>
                  </div>
                </button>

                <div className="p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-normal leading-tight text-[var(--color-text)] sm:text-[1.85rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                  <p className="mt-4 border-t hairline pt-3.5 text-xs font-medium tracking-[0.02em] text-[var(--color-accent)]">
                    {item.benefits.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-6 pb-6 sm:px-7 sm:pb-7">
                <button
                  type="button"
                  onClick={() => handleReserveRitual(item)}
                  className="btn-terracotta inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <span>{treatments.bookCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setModalItem(item)}
                  className="glass-pill-muted inline-flex items-center justify-center rounded-full px-4 py-3 text-xs font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  {treatments.detailCtaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile slider dots */}
        <div className="mt-4 flex justify-center gap-2 md:hidden">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to ${item.title}`}
              onClick={() => scrollToSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                activeIndex === idx
                  ? "w-7 bg-[var(--color-primary)]"
                  : "w-2 bg-[var(--color-muted)]/35"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Ritual Detail Modal */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ritual-modal-title"
          onClick={() => setModalItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border hairline bg-[var(--color-surface)] shadow-2xl"
          >
            <div className="relative h-64 w-full sm:h-72">
              <Image
                src={modalItem.image}
                alt={modalItem.title}
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setModalItem(null)}
                aria-label="Close ritual details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-2 text-white">
                <div>
                  <span className="inline-block rounded-full bg-black/45 px-3 py-1 text-xs font-medium backdrop-blur-md">
                    {modalItem.category} · {modalItem.duration}
                  </span>
                  <h3
                    id="ritual-modal-title"
                    className="mt-2 font-serif text-3xl font-normal sm:text-4xl"
                  >
                    {modalItem.title}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/85">Solo · Couple</p>
                  <p className="font-serif text-2xl sm:text-3xl">
                    {formatInr(modalItem.priceInr)} ·{" "}
                    {formatInr(modalItem.couplePriceInr)}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[var(--color-text)]">
                {modalItem.description}
              </p>

              <div className="rounded-2xl bg-[var(--color-surface-cream)] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Inside the Suite
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                  {modalItem.ritualNotes}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    Key Botanicals
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {modalItem.botanicals.map((botanical) => (
                      <li
                        key={botanical}
                        className="badge-soft-primary rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {botanical}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    Ideal For
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
                    {modalItem.idealFor}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Restorative Benefits
                </p>
                <ul className="mt-2 grid gap-2 sm:grid-cols-3">
                  {modalItem.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-sm text-[var(--color-text)]"
                    >
                      <Sparkles
                        className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border-t hairline pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleReserveRitual(modalItem)}
                  className="btn-terracotta inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] shadow-md transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <span>Prefill Reservation Form</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste! I would like to reserve "${modalItem.title}" (${modalItem.duration}, ${formatInr(modalItem.priceInr)}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill-muted inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text)] transition hover:border-[var(--color-primary)]"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
