"use client";

import { useState } from "react";
import { ArrowUpRight, Flame, Menu, X } from "lucide-react";
import { siteConfig } from "@/site.config";

const navItems = [
  { label: "Elements", href: "#elements" },
  { label: "Menu", href: "#menu" },
  { label: "Chef", href: "#chef" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#reserve" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#F5EFE6]/10 bg-[#0C0A09]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D2A]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E85D2A]/40 bg-[#E85D2A]/15 transition group-hover:scale-105">
            <Flame className="h-4 w-4 text-[#E85D2A]" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl font-semibold tracking-wide text-[#F5EFE6]">
            {siteConfig.brand.shortName}
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-[#C9A227] sm:inline">
            {siteConfig.brand.city}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#F5EFE6]/80 transition hover:text-[#E85D2A] focus:outline-none focus-visible:text-[#E85D2A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.hero.ctaHref}
            className="btn-ember group hidden items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] sm:inline-flex"
          >
            <span>{siteConfig.hero.ctaLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EFE6]/20 bg-[#14110F] text-[#F5EFE6] transition hover:border-[#E85D2A] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#F5EFE6]/10 bg-[#0C0A09]/95 px-4 py-5 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium uppercase tracking-[0.16em] text-[#F5EFE6]/85 transition hover:bg-[#14110F] hover:text-[#E85D2A]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteConfig.hero.ctaHref}
              onClick={() => setOpen(false)}
              className="btn-ember mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              <span>{siteConfig.hero.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
