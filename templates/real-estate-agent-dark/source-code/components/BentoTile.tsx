"use client";

import React, { useRef } from "react";

interface BentoTileProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural Bento container implementing the cursor-follow spotlight interaction.
 * Tracks pointer position in local CSS custom properties (--spot-x, --spot-y).
 */
export function BentoTile({
  children,
  className = "",
  onMouseMove,
  ...rest
}: BentoTileProps) {
  const tileRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tileRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={tileRef}
      onMouseMove={handleMouseMove}
      className={`bento-tile rounded-2xl border border-hairline bg-surface ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
