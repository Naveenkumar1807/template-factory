import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/Toast";
import { EnquiryProvider } from "@/components/EnquiryContext";
import { CartProvider } from "@/components/CartContext";
import { SmoothScroll } from "@/components/SmoothScroll";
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
        height: 800,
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
        var stored = localStorage.getItem('virasat-rasoi-theme');
        var mode = stored === 'dark' || stored === 'light'
          ? stored
          : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : '${defaultMode}');
        if (mode === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      } catch (e) {}
    })();
  `;

  const themeCss = `
    :root {
      --font-display: 'Playfair Display', Georgia, serif;
      --font-sans: 'DM Sans', system-ui, -apple-system, sans-serif;
      --bg-canvas: ${light.canvas};
      --bg-surface: ${light.surface};
      --bg-card: ${light.card};
      --text-primary: ${light.ink};
      --text-muted: ${light.muted};
      --border-color: ${light.hairline};
      --accent-crimson: ${light.crimson};
      --accent-brass: ${light.brass};
      --accent-leaf: ${light.leaf};
      --accent-copper: ${light.copper};
    }
    html.dark {
      --bg-canvas: ${dark.canvas};
      --bg-surface: ${dark.surface};
      --bg-card: ${dark.card};
      --text-primary: ${dark.ink};
      --text-muted: ${dark.muted};
      --border-color: ${dark.hairline};
      --accent-crimson: ${dark.crimson};
      --accent-brass: ${dark.brass};
      --accent-leaf: ${dark.leaf};
      --accent-copper: ${dark.copper};
    }
  `;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    servesCuisine: "North Indian, Awadhi, Mughlai",
    priceRange: siteConfig.seo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLines[0],
      addressLocality: "New Delhi",
      addressRegion: "DL",
      postalCode: "110016",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Playfair+Display:ital,wght@0,500..800;1,400..700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-crimson selection:text-white overflow-x-hidden">
        <ThemeProvider>
          <ToastProvider>
            <EnquiryProvider>
              <CartProvider>
                <SmoothScroll />
                {children}
              </CartProvider>
            </EnquiryProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
