"use client";

import { useEffect, useRef } from "react";

/**
 * Signature cursor-follow interaction: tracks pointer coordinates to drive
 * the Malabar Indigo ambient gradient (--cursor-x / --cursor-y) and a subtle
 * viewfinder reticle on fine-pointer devices.
 */
export function CursorSpotlight() {
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      document.documentElement.style.setProperty("--cursor-x", `${currentX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${currentY}px`);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0)`;
        ringRef.current.style.opacity = "1";
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="cursor-ring-indicator pointer-events-none fixed left-0 top-0 z-50 hidden h-9 w-9 rounded-full border border-gallery-indigo/40 opacity-0 transition-opacity duration-300 md:block"
    >
      <span className="absolute inset-2.5 rounded-full border border-gallery-indigo/25" />
    </div>
  );
}
