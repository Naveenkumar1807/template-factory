import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.url),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.url,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { light, dark, defaultMode } = siteConfig.theme;

  const themeScript = `
    (function() {
      try {
        var saved = localStorage.getItem('zaffran-theme');
        var mode = saved || '${defaultMode}';
        if (mode === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } catch (e) {}
    })();
  `;

  const themeOverrideStyle = `
    :root {
      --font-display: 'Fraunces', Georgia, serif;
      --font-sans: 'DM Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
      --bg-canvas: ${light.bgCanvas};
      --bg-surface: ${light.bgSurface};
      --bg-card: ${light.bgCard};
      --text-primary: ${light.textPrimary};
      --text-muted: ${light.textMuted};
      --border-color: ${light.borderColor};
      --accent-terracotta: ${light.accentTerracotta};
      --accent-saffron: ${light.accentSaffron};
      --accent-kokum: ${light.accentKokum};
      --accent-cobalt: ${light.accentCobalt};
      --accent-jade: ${light.accentJade};
    }
    .dark {
      --bg-canvas: ${dark.bgCanvas};
      --bg-surface: ${dark.bgSurface};
      --bg-card: ${dark.bgCard};
      --text-primary: ${dark.textPrimary};
      --text-muted: ${dark.textMuted};
      --border-color: ${dark.borderColor};
      --accent-terracotta: ${dark.accentTerracotta};
      --accent-saffron: ${dark.accentSaffron};
      --accent-kokum: ${dark.accentKokum};
      --accent-cobalt: ${dark.accentCobalt};
      --accent-jade: ${dark.accentJade};
    }
  `;

  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    servesCuisine: ["Indian", "Coastal Indian", "Wood-Fire Contemporary"],
    priceRange: "₹₹₹",
    telephone: siteConfig.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine1,
      addressLocality: "Bengaluru",
      addressRegion: "KA",
      postalCode: "560038",
      addressCountry: "IN",
    },
    url: siteConfig.seo.url,
  };

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      style={{ colorScheme: "light dark" } as CSSProperties}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: themeOverrideStyle }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}
