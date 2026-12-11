import React from "react";
import { SalonPageClient } from "@/components/SalonPageClient";
import { siteConfig } from "@/site.config";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: siteConfig.brand.fullName,
    description: siteConfig.seo.description,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: siteConfig.brand.city,
      addressCountry: "IN",
    },
    priceRange: "₹₹",
    url: siteConfig.seo.siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SalonPageClient />
    </>
  );
}
