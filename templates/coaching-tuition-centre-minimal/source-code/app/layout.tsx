import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { siteConfig } from "@/site.config";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ToastProvider } from "@/components/Toast";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1280,
        height: 720,
        alt: siteConfig.brand.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('sankalp-theme-mode');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var mode = saved === 'light' || saved === 'dark' ? saved : (prefersDark ? 'dark' : '${siteConfig.theme.defaultMode}');
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

const { light, dark } = siteConfig.theme;

const themeCssVariables = `
:root {
  --bg: ${light.bg};
  --surface: ${light.surface};
  --surface-alt: ${light.surfaceAlt};
  --ink: ${light.ink};
  --muted: ${light.muted};
  --border: ${light.border};
  --accent: ${light.accent};
  --accent-ink: ${light.accentInk};
  --highlight: ${light.highlight};
}
.dark {
  --bg: ${dark.bg};
  --surface: ${dark.surface};
  --surface-alt: ${dark.surfaceAlt};
  --ink: ${dark.ink};
  --muted: ${dark.muted};
  --border: ${dark.border};
  --accent: ${dark.accent};
  --accent-ink: ${dark.accentInk};
  --highlight: ${dark.highlight};
}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCssVariables }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-base text-ink antialiased">
        <Script id="sankalp-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accent-ink"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <ToastProvider>
            <SmoothScroll />
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
