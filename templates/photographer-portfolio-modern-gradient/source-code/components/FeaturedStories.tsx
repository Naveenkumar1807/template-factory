"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, type FeaturedStory } from "@/site.config";
import { Reveal } from "@/components/Reveal";

interface FeaturedStoriesProps {
  onSelectStoryCategory: (category: FeaturedStory["category"]) => void;
}

export function FeaturedStories({ onSelectStoryCategory }: FeaturedStoriesProps) {
  const { storiesSection } = siteConfig;

  const handleOpenSeries = (story: FeaturedStory) => {
    onSelectStoryCategory(story.category);
    const archiveEl = document.getElementById("archive");
    archiveEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="stories" className="py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-gallery-text sm:text-5xl">
                {storiesSection.heading}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-gallery-muted sm:text-lg">
                {storiesSection.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Horizontal snap slider on mobile, Asymmetric Swiss Grid on desktop */}
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-12 md:gap-7 md:overflow-visible md:pb-0">
          {storiesSection.stories.map((story, idx) => {
            const isWide = idx === 0 || idx === 3;
            const spanClass = isWide ? "md:col-span-7" : "md:col-span-5";

            return (
              <article
                key={story.id}
                className={`group w-[84%] shrink-0 snap-start md:w-auto ${spanClass}`}
              >
                <Reveal delayMs={idx * 70} className="h-full">
                  <button
                    type="button"
                    onClick={() => handleOpenSeries(story)}
                    className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-gallery-surface text-left transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-gallery-indigo"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-gallery-elevated ${
                        isWide ? "aspect-[16/10]" : "aspect-[4/3] md:aspect-[16/13]"
                      }`}
                    >
                      <Image
                        src={story.image}
                        alt={story.alt}
                        fill
                        sizes="(max-width: 768px) 84vw, (max-width: 1280px) 55vw, 720px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-4 left-5 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                        {story.framesCount}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gallery-indigo">
                            {story.category} · {story.year}
                          </span>
                          <span className="text-xs font-medium text-gallery-muted">
                            {story.location}
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-gallery-text sm:text-2xl">
                          {story.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-gallery-muted">
                          {story.summary}
                        </p>
                      </div>

                      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gallery-indigo">
                        <span>View in Archive</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
