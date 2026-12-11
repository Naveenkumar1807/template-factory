import type { ThemePalette } from "@/site.config";

export function themeToCssVars(palette: ThemePalette): Record<string, string> {
  return {
    "--color-canvas": palette.canvas,
    "--color-surface": palette.surface,
    "--color-card": palette.card,
    "--color-ink": palette.ink,
    "--color-muted": palette.muted,
    "--color-border": palette.border,
    "--color-accent": palette.accent,
    "--color-accent-ink": palette.accentInk,
    "--color-secondary": palette.secondary,
    "--color-plum": palette.plum,
    "--color-sage": palette.sage,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
