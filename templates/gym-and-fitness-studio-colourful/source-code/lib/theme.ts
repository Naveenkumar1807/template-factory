import type { ThemePalette } from "@/site.config";

export function themeToCssVars(palette: ThemePalette): Record<string, string> {
  return {
    "--color-canvas": palette.canvas,
    "--color-surface": palette.surface,
    "--color-card": palette.card,
    "--color-ink": palette.ink,
    "--color-muted": palette.muted,
    "--color-border": palette.border,
    "--color-vermilion": palette.vermilion,
    "--color-volt": palette.volt,
    "--color-volt-ink": palette.voltInk,
    "--color-cobalt": palette.cobalt,
    "--color-violet": palette.violet,
    "--color-amber": palette.amber,
  };
}

export type AccentKey = "vermilion" | "volt" | "cobalt" | "violet" | "amber";

export const ACCENT_STYLES: Record<
  AccentKey,
  {
    bg: string;
    textOnBg: string;
    text: string;
    border: string;
    softBg: string;
  }
> = {
  vermilion: {
    bg: "bg-vermilion",
    textOnBg: "text-white",
    text: "text-vermilion",
    border: "border-vermilion",
    softBg: "bg-vermilion/10",
  },
  volt: {
    bg: "bg-volt",
    textOnBg: "text-voltInk",
    text: "text-ink",
    border: "border-volt",
    softBg: "bg-volt/25",
  },
  cobalt: {
    bg: "bg-cobalt",
    textOnBg: "text-white",
    text: "text-cobalt",
    border: "border-cobalt",
    softBg: "bg-cobalt/10",
  },
  violet: {
    bg: "bg-violet",
    textOnBg: "text-white",
    text: "text-violet",
    border: "border-violet",
    softBg: "bg-violet/10",
  },
  amber: {
    bg: "bg-amber",
    textOnBg: "text-voltInk",
    text: "text-amber",
    border: "border-amber",
    softBg: "bg-amber/15",
  },
};
