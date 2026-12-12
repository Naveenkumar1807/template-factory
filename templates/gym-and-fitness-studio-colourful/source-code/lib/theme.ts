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
    "--color-accent-hover": palette.accentHover,
    "--color-accent-ink": palette.accentInk,
  };
}
