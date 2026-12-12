"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { siteConfig } from "@/site.config";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

function BakeryEmblem() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="h-5 w-5 text-white"
      aria-hidden="true"
    >
      <path
        d="M7 20.5C7 14.7 11.03 10 16 10C20.97 10 25 14.7 25 20.5C25 22.98 22.98 25 20.5 25H11.5C9.02 25 7 22.98 7 20.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 15.5C13.8 17 15.2 18.8 16 21.5M17.5 14.5C18.9 16 19.8 17.8 20.3 20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M13 6.5C13 5.2 14.2 4.5 14.2 3.2M18.5 6.8C18.5 5.5 19.7 4.8 19.7 3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [isDark, setIsDark] = useState(
    siteConfig.theme.defaultMode === "dark",
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("kora-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/75 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
        >
          <span className="gradient-bg-warm flex h-10 w-10 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-105">
            <BakeryEmblem />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-tight tracking-tight text-ink">
              {siteConfig.brand.name}
            </span>
            <span className="text-xs font-medium text-muted">
              {siteConfig.brand.neighbourhood}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink focus:outline-none focus-visible:text-ink focus-visible:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark
                ? `Switch to ${siteConfig.theme.lightLabel} mode`
                : `Switch to ${siteConfig.theme.darkLabel} mode`
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-jaggery focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-jaggery" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {siteConfig.theme.lightLabel}
                </span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-jaggery" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {siteConfig.theme.darkLabel}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open WhatsApp order bag with ${bagCount} items`}
            className="gradient-bg-warm inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-jaggery"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Order Bag</span>
            {bagCount > 0 && (
              <span className="rounded-full bg-white/25 px-2 py-0.5 text-xs font-bold leading-none">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:border-jaggery lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface/95 px-4 py-5 backdrop-blur-md lg:hidden"
        >
          <ul className="flex flex-col gap-2">
            {siteConfig.navigation.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-2xl px-4 py-2.5 text-base font-medium text-ink transition-colors hover:bg-card"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
