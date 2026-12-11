"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, Film, Pause, Play } from "lucide-react";
import { siteConfig } from "@/site.config";

export default function HeroVideoStage() {
  const { hero } = siteConfig;
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hasCustomVideo = Boolean(hero.videoSrc && hero.videoSrc.trim().length > 0);
  const activeScene = hero.scenes[activeSceneIndex] ?? hero.scenes[0];

  // Auto-advance the 3-scene culinary cinema reel when playing in reel mode
  useEffect(() => {
    if (!isPlaying || (hasCustomVideo && videoReady)) return;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % hero.scenes.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, hasCustomVideo, videoReady, hero.scenes.length]);

  // Subtle scroll-linked parallax on the hero cinema frame
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.18, 96);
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
    <section className="relative border-b border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-14 lg:pt-8">
        {/* Asymmetric Swiss Grid Header + Colourful Spice Accent Bar */}
        <div className="mb-6 grid grid-cols-1 gap-4 border-b border-hairline pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-block h-2.5 w-8 bg-terracotta" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {hero.indexLabel}
              </span>
            </div>
            <h1 className="font-display text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-[4.25rem]">
              {hero.headline}
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4 lg:border-l lg:border-hairline lg:pl-6">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {hero.subheadline}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 bg-terracotta px-5 text-sm font-semibold text-white transition-colors hover:bg-kokum focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                {hero.primaryCta.label}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-11 items-center border border-ink/25 bg-card px-5 text-sm font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>

        {/* Full-Bleed Widescreen Video / Culinary Cinema Stage */}
        <div className="relative overflow-hidden border border-hairline bg-[#120D0B]">
          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8.5] lg:aspect-[16/7.6]">
            {/* Native HTML5 Video Layer (when videoSrc is configured in site.config.ts) */}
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

            {/* Interactive 3-Scene Culinary Motion Reel (plays smoothly out of the box) */}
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

            {/* Subtle warm vignette for crisp lower-third controls */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              aria-hidden="true"
            />

            {/* Lower-third Swiss Reel HUD */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-end sm:p-6">
              <div className="flex items-center gap-3 text-white">
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={isPlaying ? "Pause hero dining reel" : "Play hero dining reel"}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-black/55 text-white backdrop-blur-sm transition-colors hover:border-saffron hover:bg-terracotta"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-saffron">
                    <Film className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {hasCustomVideo && videoReady
                        ? "Kitchen Video Reel"
                        : `Scene ${activeScene.code} · ${activeScene.label}`}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-white/95">
                    {activeScene.caption}
                  </p>
                </div>
              </div>

              {/* Scene Selector Buttons */}
              {(!hasCustomVideo || !videoReady) && (
                <div
                  className="flex flex-wrap items-center gap-1.5"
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
                        className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                          selected
                            ? "bg-saffron font-semibold text-[#1F1512]"
                            : "border border-white/25 bg-black/50 text-white/85 hover:bg-black/75"
                        }`}
                      >
                        {scene.code} {scene.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 4-Colour Spice Strip along bottom edge */}
          <div className="grid h-1.5 w-full grid-cols-4" aria-hidden="true">
            <div className="bg-terracotta" />
            <div className="bg-saffron" />
            <div className="bg-kokum" />
            <div className="bg-cobalt" />
          </div>
        </div>
      </div>
    </section>
  );
}
