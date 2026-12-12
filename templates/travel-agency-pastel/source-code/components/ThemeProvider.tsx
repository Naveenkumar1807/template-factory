"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { siteConfig } from "@/site.config";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

const STORAGE_KEY = "vihaan-voyages-theme";

function applyPaletteVars(mode: Theme) {
  const palette =
    mode === "dark" ? siteConfig.colors.dark : siteConfig.colors.light;
  const root = document.documentElement;
  root.style.setProperty("--color-bg", palette.background);
  root.style.setProperty("--color-surface", palette.surface);
  root.style.setProperty("--color-card", palette.card);
  root.style.setProperty("--color-ink", palette.ink);
  root.style.setProperty("--color-muted", palette.muted);
  root.style.setProperty("--color-border", palette.border);
  root.style.setProperty("--color-accent", palette.accent);
  root.style.setProperty("--color-accent-ink", palette.accentInk);
  root.style.setProperty("--color-accent-soft", palette.accentSoft);
  root.style.setProperty("--color-accent-pastel", palette.accentPastel);
  root.classList.toggle("dark", mode === "dark");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      applyPaletteVars(saved);
      return;
    }
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const initial: Theme = prefersDark ? "dark" : "light";
    setTheme(initial);
    applyPaletteVars(initial);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      applyPaletteVars(next);
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
