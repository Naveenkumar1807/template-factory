"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: -72 },
      respectReducedMotion: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
