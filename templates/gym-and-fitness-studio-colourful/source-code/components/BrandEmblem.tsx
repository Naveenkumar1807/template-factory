import React from "react";

interface BrandEmblemProps {
  className?: string;
}

export function BrandEmblem({ className = "h-9 w-9" }: BrandEmblemProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="8" fill="var(--color-accent)" />
      {/* Asymmetric Swiss sprint track lanes + barbell mark */}
      <path
        d="M9 28L16.5 12H22L14.5 28H9Z"
        fill="var(--color-accent-ink)"
      />
      <path
        d="M19.5 28L25 16H31L25.5 28H19.5Z"
        fill="var(--color-accent-ink)"
        fillOpacity="0.88"
      />
      <rect x="26" y="10" width="5" height="3.5" rx="1" fill="var(--color-accent-ink)" />
    </svg>
  );
}
