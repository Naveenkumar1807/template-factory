import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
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
        width: 1344,
        height: 756,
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

export default function RootLayout({ children }: { children: ReactNode }) {
  const { light, dark, defaultMode } = siteConfig.theme;

  const themeScript = `
    (function() {
      try {
        var saved = localStorage.getItem('ember-theme');
        var mode = (saved === 'light' || saved === 'dark') ? saved : '${defaultMode}';
        if (mode === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (e) {}
    })();
  `;

  const themeVariables = `
    :root {
      --bg-canvas: ${light.bgCanvas};
      --bg-surface: ${light.bgSurface};
      --bg-card: ${light.bgCard};
      --text-primary: ${light.textPrimary};
      --text-muted: ${light.textMuted};
      --border-color: ${light.borderColor};
      --accent: ${light.accent};
      --accent-hover: ${light.accentHover};
      --accent-text: ${light.accentText};
      --accent-contrast: ${light.accentContrast};
    }
    .dark {
      --bg-canvas: ${dark.bgCanvas};
      --bg-surface: ${dark.bgSurface};
      --bg-card: ${dark.bgCard};
      --text-primary: ${dark.textPrimary};
      --text-muted: ${dark.textMuted};
      --border-color: ${dark.borderColor};
      --accent: ${dark.accent};
      --accent-hover: ${dark.accentHover};
      --accent-text: ${dark.accentText};
      --accent-contrast: ${dark.accentContrast};
    }
  `;

  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    image: `${siteConfig.seo.siteUrl}${siteConfig.seo.ogImage}`,
    servesCuisine: siteConfig.seo.servesCuisine,
    priceRange: siteConfig.seo.priceRange,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    openingHours: "Mo-Su 12:00-23:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine1,
      addressLocality: siteConfig.brand.city,
      addressRegion: "TN",
      postalCode: "641018",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={defaultMode === "dark" ? "dark" : undefined}
      style={{ colorScheme: "dark light" } as CSSProperties}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: themeVariables }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ember focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-ember-contrast"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <ToastProvider>
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
