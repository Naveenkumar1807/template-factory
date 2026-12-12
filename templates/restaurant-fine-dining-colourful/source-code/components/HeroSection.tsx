"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, Film, Pause, Play } from "lucide-react";
import { siteConfig } from "@/site.config";

export default function HeroSection() {
  const { hero } = siteConfig;
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hasCustomVideo = Boolean(hero.videoSrc && hero.videoSrc.trim().length > 0);
  const activeScene = hero.scenes[activeSceneIndex] ?? hero.scenes[0];

  useEffect(() => {
    if (!isPlaying || (hasCustomVideo && videoReady)) return;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % hero.scenes.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPlaying, hasCustomVideo, videoReady, hero.scenes.length]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.16, 84);
        setParallaxY(y);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const togglePlayback = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (videoRef.current && hasCustomVideo && videoReady) {
      if (nextState) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <section className="relative bg-canvas pb-16 pt-8 sm:pb-24 sm:pt-10 lg:pb-28 lg:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Swiss Grid Editorial Header */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:mb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-[4.25rem]">
              {hero.headline}
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-5 lg:pl-8">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {hero.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                {hero.primaryCta.label}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-12 items-center rounded-full border border-hairline bg-card px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Atmospheric Cinema Stage */}
        <div className="relative overflow-hidden rounded-3xl bg-[#120D0B] shadow-2xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8.5] lg:aspect-[16/7.4]">
            {hasCustomVideo && (
              <video
                ref={videoRef}
                src={hero.videoSrc}
                poster={hero.posterImage}
                autoPlay
                muted
                loop
                playsInline
                onCanPlay={() => setVideoReady(true)}
                onError={() => setVideoReady(false)}
                style={{ transform: `translate3d(0, ${parallaxY * 0.45}px, 0) scale(1.06)` }}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  videoReady ? "opacity-100" : "opacity-0"
                }`}
              />
            )}

            {(!hasCustomVideo || !videoReady) &&
              hero.scenes.map((scene, index) => {
                const isActive = index === activeSceneIndex;
                return (
                  <div
                    key={scene.id}
                    aria-hidden={!isActive}
                    style={{ transform: `translate3d(0, ${parallaxY * 0.4}px, 0)` }}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      isActive ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    <Image
                      src={scene.image}
                      alt={scene.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1280px) 100vw, 1280px"
                      className={`object-cover ${
                        isPlaying && isActive ? "animate-cinema-reel" : ""
                      }`}
                    />
                  </div>
                );
              })}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              aria-hidden="true"
            />

            {/* Lower-Third Cinema Controls */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-7">
              <div className="flex items-center gap-3.5 text-white">
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={isPlaying ? "Pause hero dining reel" : "Play hero dining reel"}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/85">
                    <Film className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>
                      {hasCustomVideo && videoReady ? "Kitchen Film" : activeScene.label}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-white/95 sm:text-base">
                    {activeScene.caption}
                  </p>
                </div>
              </div>

              {(!hasCustomVideo || !videoReady) && (
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Hero kitchen reel scenes"
                >
                  {hero.scenes.map((scene, index) => {
                    const selected = index === activeSceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setActiveSceneIndex(index)}
                        className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                          selected
                            ? "bg-accent text-white"
                            : "border border-white/25 bg-black/45 text-white/90 hover:bg-black/70"
                        }`}
                      >
                        {scene.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
