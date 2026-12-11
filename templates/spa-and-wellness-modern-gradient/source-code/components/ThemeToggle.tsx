"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="glass-card inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-text)] transition hover:scale-105 hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
      )}
    </button>
  );
}
