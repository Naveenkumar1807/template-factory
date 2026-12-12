"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { siteConfig } from "@/site.config";

export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const STORAGE_KEY = "sanctuary-theme-mode";
const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof window === "undefined") {
    return siteConfig.theme.defaultMode;
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return siteConfig.theme.defaultMode;
}

function getServerSnapshot(): ThemeMode {
  return siteConfig.theme.defaultMode;
}

function subscribeMounted(): () => void {
  return () => {};
}

function applyThemeTokens(mode: ThemeMode) {
  const root = document.documentElement;
  const palette = siteConfig.theme[mode];
  root.classList.toggle("dark", mode === "dark");
  root.style.setProperty("--color-bg", palette.bg);
  root.style.setProperty("--color-surface", palette.surface);
  root.style.setProperty("--color-surface-alt", palette.surfaceAlt);
  root.style.setProperty("--color-surface-cream", palette.surfaceCream);
  root.style.setProperty("--color-footer-bg", palette.footerBg);
  root.style.setProperty("--color-text", palette.text);
  root.style.setProperty("--color-muted", palette.muted);
  root.style.setProperty("--color-primary", palette.primary);
  root.style.setProperty("--color-secondary", palette.secondary);
  root.style.setProperty("--color-accent", palette.accent);
  root.style.setProperty("--color-btn-from", palette.btnFrom);
  root.style.setProperty("--color-btn-to", palette.btnTo);
  root.style.setProperty("--color-btn-text", palette.btnText);
  root.style.setProperty("--color-orb-one", palette.orbOne);
  root.style.setProperty("--color-orb-two", palette.orbTwo);
  root.style.setProperty("--color-orb-three", palette.orbThree);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot
  );
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false
  );

  useEffect(() => {
    applyThemeTokens(theme);
  }, [theme]);

  const setTheme = useCallback((mode: ThemeMode) => {
    window.localStorage.setItem(STORAGE_KEY, mode);
    applyThemeTokens(mode);
    notifyListeners();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
