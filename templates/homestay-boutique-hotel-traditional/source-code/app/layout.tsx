import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { siteConfig } from "@/site.config";
import "./globals.css";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  metadataBase: new URL(siteConfig.seo.siteUrl),
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    locale: siteConfig.seo.locale,
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 1000,
        alt: siteConfig.hero.imageAlt,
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
        var stored = localStorage.getItem('aangan-theme');
        var mode = stored === 'dark' || stored === 'light' ? stored : '${defaultMode}';
        if (mode === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      } catch (e) {}
    })();
  `;

  const lightVars = {
    "--font-display": "'Newsreader', Georgia, serif",
    "--font-sans": "'Manrope', system-ui, -apple-system, sans-serif",
    "--font-mono": "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace",
    "--bg-canvas": light.canvas,
    "--bg-surface": light.surface,
    "--bg-card": light.card,
    "--text-primary": light.ink,
    "--text-muted": light.muted,
    "--border-color": light.hairline,
    "--accent-indigo": light.indigo,
    "--accent-sindoor": light.sindoor,
    "--accent-brass": light.brass,
    "--accent-teak": light.teak,
  } as CSSProperties;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    priceRange: siteConfig.seo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLines[0],
      addressLocality: "Udaipur",
      addressRegion: "Rajasthan",
      postalCode: "313001",
      addressCountry: "IN",
    },
  };

  // Expose dark variables cleanly via inline style sheet driven by site.config.ts
  const darkVarsCss = `
    html.dark {
      --bg-canvas: ${dark.canvas};
      --bg-surface: ${dark.surface};
      --bg-card: ${dark.card};
      --text-primary: ${dark.ink};
      --text-muted: ${dark.muted};
      --border-color: ${dark.hairline};
      --accent-indigo: ${dark.indigo};
      --accent-sindoor: ${dark.sindoor};
      --accent-brass: ${dark.brass};
      --accent-teak: ${dark.teak};
    }
  `;

  return (
    <html
      lang="en-IN"
      style={lightVars}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: darkVarsCss }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-canvas text-ink selection:bg-indigo selection:text-white">
        {children}
      </body>
    </html>
  );
}
