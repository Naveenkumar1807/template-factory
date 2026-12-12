"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig, ThemePalette } from "@/site.config";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: siteConfig.theme.defaultMode,
  toggleMode: () => {},
});

function applyPaletteVariables(palette: ThemePalette) {
  const root = document.documentElement;
  root.style.setProperty("--color-canvas", palette.canvas);
  root.style.setProperty("--color-surface", palette.surface);
  root.style.setProperty("--color-card", palette.card);
  root.style.setProperty("--color-ink", palette.ink);
  root.style.setProperty("--color-muted", palette.muted);
  root.style.setProperty("--color-border", palette.border);
  root.style.setProperty("--color-accent", palette.accent);
  root.style.setProperty("--color-accent-hover", palette.accentHover);
  root.style.setProperty("--color-accent-ink", palette.accentInk);
  root.style.setProperty("--color-accent-soft", palette.accentSoft);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(siteConfig.theme.defaultMode);

  useEffect(() => {
    const stored = window.localStorage.getItem("kiran-clinic-theme") as ThemeMode | null;
    const isDarkClass = document.documentElement.classList.contains("dark");
    const initial: ThemeMode = stored ?? (isDarkClass ? "dark" : siteConfig.theme.defaultMode);
    setMode(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    applyPaletteVariables(initial === "dark" ? siteConfig.theme.dark : siteConfig.theme.light);
  }, []);

  const toggleMode = () => {
    const next: ThemeMode = mode === "light" ? "dark" : "light";
    setMode(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    applyPaletteVariables(next === "dark" ? siteConfig.theme.dark : siteConfig.theme.light);
    try {
      window.localStorage.setItem("kiran-clinic-theme", next);
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
