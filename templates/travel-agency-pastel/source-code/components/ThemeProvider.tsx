"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/site.config";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "nila-trails-theme";

function applyPaletteVariables(mode: ThemeMode) {
  const root = document.documentElement;
  const palette = mode === "dark" ? siteConfig.colors.dark : siteConfig.colors.light;

  root.style.setProperty("--color-bg", palette.bg);
  root.style.setProperty("--color-surface", palette.surface);
  root.style.setProperty("--color-card", palette.card);
  root.style.setProperty("--color-ink", palette.ink);
  root.style.setProperty("--color-muted", palette.muted);
  root.style.setProperty("--color-border", palette.border);
  root.style.setProperty("--color-accent", palette.accent);
  root.style.setProperty("--color-accent-ink", palette.accentInk);
  root.style.setProperty("--color-accent-soft", palette.accentSoft);
  root.style.setProperty("--color-pastel-mint", palette.pastelMint);
  root.style.setProperty("--color-pastel-mint-ink", palette.pastelMintInk);
  root.style.setProperty("--color-pastel-sky", palette.pastelSky);
  root.style.setProperty("--color-pastel-sky-ink", palette.pastelSkyInk);
  root.style.setProperty("--color-pastel-butter", palette.pastelButter);
  root.style.setProperty("--color-pastel-butter-ink", palette.pastelButterInk);
  root.style.setProperty("--color-pastel-lavender", palette.pastelLavender);
  root.style.setProperty("--color-pastel-lavender-ink", palette.pastelLavenderInk);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: ThemeMode = stored === "dark" || stored === "light" ? stored : prefersDark ? "dark" : "light";

    setThemeState(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    applyPaletteVariables(initial);
  }, []);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    window.localStorage.setItem(STORAGE_KEY, mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
    applyPaletteVariables(mode);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
