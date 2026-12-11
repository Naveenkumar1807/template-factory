"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatInr } from "@/lib/format";

export function TreatmentSlider() {
  const { treatments } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState<string>(
    treatments.categories[0] ?? "All"
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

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

  return (
    <section
      id="treatments"
      className="border-b hairline bg-[var(--color-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              01 / {treatments.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.5rem]">
              {treatments.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              {treatments.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="font-mono text-xs text-[var(--color-muted)]">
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

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Treatment categories"
          className="mt-8 flex flex-wrap gap-2"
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
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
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

        {/* Horizontal Kinetic Gallery Reel */}
        <div
          ref={trackRef}
          tabIndex={0}
          aria-label="Treatments carousel"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollToSlide(activeIndex + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollToSlide(activeIndex - 1);
            }
          }}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          {filteredItems.map((item, idx) => {
            const whatsappMessage = `Namaste! I would like to reserve "${item.title}" (${item.duration}, ${formatInr(item.priceInr)}).`;
            const serial = `0${idx + 1}`;
            return (
              <article
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className="group flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] border hairline bg-[var(--color-bg)] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[48%] lg:w-[34%]"
              >
                <div>
                  <div className="relative h-56 overflow-hidden sm:h-60">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={640}
                      height={420}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    />
                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                      <span
                        className="rounded-full px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-white shadow-sm"
                        style={{
                          background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})`,
                        }}
                      >
                        {serial} · {item.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 font-mono text-xs backdrop-blur-md">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.duration}
                      </span>
                      <span className="font-serif text-2xl font-normal">
                        {formatInr(item.priceInr)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-serif text-2xl font-normal leading-tight text-[var(--color-text)] sm:text-[1.7rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      {item.description}
                    </p>
                    <p className="mt-4 border-t hairline pt-3 font-mono text-xs tracking-[0.04em] text-[var(--color-primary)]">
                      {item.benefits.join(" · ")}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <a
                    href={buildWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between rounded-full border hairline bg-[var(--color-surface)] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>{treatments.bookCtaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
