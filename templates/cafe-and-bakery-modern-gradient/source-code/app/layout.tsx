import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  metadataBase: new URL(siteConfig.seo.url),
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.url,
    siteName: siteConfig.brand.name,
    locale: siteConfig.seo.locale,
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1280,
        height: 720,
        alt: siteConfig.hero.heroImageAlt,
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
        var saved = localStorage.getItem('kora-theme');
        var mode = saved === 'dark' || saved === 'light' ? saved : '${defaultMode}';
        if (mode === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
      } catch (e) {}
    })();
  `;

  const dynamicCssVars = `
    :root {
      --color-canvas: ${light.canvas};
      --color-surface: ${light.surface};
      --color-card: ${light.card};
      --color-ink: ${light.ink};
      --color-muted: ${light.muted};
      --color-border: ${light.border};
      --color-jaggery: ${light.jaggery};
      --color-cinnamon: ${light.cinnamon};
      --color-roseberry: ${light.roseberry};
      --color-pistachio: ${light.pistachio};
    }
    html.dark {
      --color-canvas: ${dark.canvas};
      --color-surface: ${dark.surface};
      --color-card: ${dark.card};
      --color-ink: ${dark.ink};
      --color-muted: ${dark.muted};
      --color-border: ${dark.border};
      --color-jaggery: ${dark.jaggery};
      --color-cinnamon: ${dark.cinnamon};
      --color-roseberry: ${dark.roseberry};
      --color-pistachio: ${dark.pistachio};
    }
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: dynamicCssVars }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-jaggery/25 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
