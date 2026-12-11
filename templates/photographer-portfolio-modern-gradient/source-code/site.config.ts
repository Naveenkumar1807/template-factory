export type GalleryCategory =
  | "All"
  | "Weddings"
  | "Editorial"
  | "Architecture"
  | "Portraits";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  location: string;
  year: string;
  image: string;
  alt: string;
  aspect: "3/4" | "4/3" | "2/3" | "16/9" | "1/1";
  exif: {
    camera: string;
    lens: string;
    settings: string;
    stock: string;
  };
  caption: string;
}

export interface PackageTier {
  id: string;
  code: string;
  name: string;
  tagline: string;
  priceInr: string;
  duration: string;
  featured?: boolean;
  deliverables: string[];
  turnaround: string;
}

export interface CraftPillar {
  index: string;
  title: string;
  description: string;
  spec: string;
}

export interface ClientNote {
  id: string;
  quote: string;
  client: string;
  commission: string;
  city: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    monogram: string;
    founder: string;
    coordinateLabel: string;
    tagline: string;
    established: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    siteUrl: string;
  };
  theme: {
    defaultMode: "light" | "dark";
    light: {
      bg: string;
      surface: string;
      elevated: string;
      text: string;
      muted: string;
      border: string;
      primary: string;
      secondary: string;
      accent: string;
    };
    dark: {
      bg: string;
      surface: string;
      elevated: string;
      text: string;
      muted: string;
      border: string;
      primary: string;
      secondary: string;
      accent: string;
    };
  };
  navigation: { label: string; href: string }[];
  hero: {
    indexLabel: string;
    headlineLines: [string, string, string];
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    availabilityNote: string;
    primaryFrame: {
      image: string;
      alt: string;
      title: string;
      exif: string;
    };
    secondaryFrame: {
      image: string;
      alt: string;
      title: string;
      exif: string;
    };
  };
  gallerySection: {
    indexLabel: string;
    heading: string;
    subheading: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  aboutSection: {
    indexLabel: string;
    heading: string;
    narrative: string[];
    image: string;
    imageAlt: string;
    imageCaption: string;
    pillars: CraftPillar[];
    kitList: string[];
  };
  packagesSection: {
    indexLabel: string;
    heading: string;
    subheading: string;
    currencyNote: string;
    tiers: PackageTier[];
    addons: { name: string; priceInr: string }[];
  };
  testimonialsSection: {
    indexLabel: string;
    heading: string;
    pressMentions: string[];
    notes: ClientNote[];
  };
  bookingSection: {
    indexLabel: string;
    heading: string;
    subheading: string;
    cities: string[];
    shootTypes: string[];
    budgetRanges: string[];
  };
  contact: {
    email: string;
    phoneDisplay: string;
    whatsappNumber: string; // International format without '+' or spaces, e.g. 919820411234
    whatsappDefaultMessage: string;
    studioAddress: string;
    studioHours: string;
    instagramHandle: string;
    instagramUrl: string;
    mapEmbedUrl: string;
  };
  footer: {
    copyright: string;
    note: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Kala & Silver Studio",
    monogram: "K/S",
    founder: "Arjun Malhotra",
    coordinateLabel: "18.9220° N · 72.8347° E — KALA GHODA, MUMBAI",
    tagline: "Fine-Art Wedding, Editorial & Architectural Photography across India",
    established: "EST. 2018",
  },
  seo: {
    title: "Kala & Silver Studio | Fine-Art Photographer Portfolio — Mumbai, Goa & Udaipur",
    description:
      "Archival wedding stories, editorial campaigns, and architectural studies captured on medium format digital and 35mm film across India. View gallery, packages in INR, and book a commission.",
    keywords: [
      "Indian wedding photographer",
      "editorial photographer Mumbai",
      "architectural photography India",
      "Udaipur destination wedding photography",
      "fine art photography portfolio",
    ],
    ogImage: "/images/hero-udaipur-arch.jpg",
    siteUrl: "https://kalaandsilver.example.com",
  },
  theme: {
    defaultMode: "dark",
    light: {
      bg: "#F7F5F2",
      surface: "#EFECE7",
      elevated: "#FFFFFF",
      text: "#111214",
      muted: "#535760",
      border: "#DCD7CE",
      primary: "#3B4CCA", // Malabar Indigo
      secondary: "#D96B27", // Darkroom Safelight Amber
      accent: "#7C3AED", // Twilight Violet
    },
    dark: {
      bg: "#0A0B0E",
      surface: "#12141A",
      elevated: "#181B23",
      text: "#F4F2EE",
      muted: "#9FA5B2",
      border: "#252935",
      primary: "#6474F5", // Luminous Indigo
      secondary: "#F0843C", // Warm Safelight Amber
      accent: "#A78BFA", // Twilight Mist Violet
    },
  },
  navigation: [
    { label: "Archive", href: "#archive" },
    { label: "Practice", href: "#practice" },
    { label: "Packages", href: "#packages" },
    { label: "Notes", href: "#notes" },
    { label: "Enquire", href: "#booking" },
  ],
  hero: {
    indexLabel: "01 / MUMBAI · GOA · JAIPUR — ARCHIVAL STUDIO",
    headlineLines: ["LIGHT HELD IN", "SILVER &", "INDIGO."],
    subheadline:
      "Intimate heritage weddings, architectural monographs, and tactile editorial portraits shot on medium format digital and 120mm film across India.",
    primaryCta: "Explore Archive",
    secondaryCta: "Commission 2026–27",
    availabilityNote: "Now accepting Q4 2026 & Q1 2027 destination commissions · 14 dates remaining",
    primaryFrame: {
      image: "/images/hero-udaipur-arch.jpg",
      alt: "Bride silhouette framed inside an ornate sandstone palace archway in Udaipur at golden hour",
      title: "SOLSTICE ARCHIVE — UDAIPUR",
      exif: "80MM F/2.8 · 1/500S · PORTRA 400",
    },
    secondaryFrame: {
      image: "/images/gallery-jaipur-dusk.jpg",
      alt: "Marble wedding pavilion lit by brass lanterns and floating diyas beside Lake Pichola at twilight",
      title: "TWILIGHT MANDAP — LAKE PICHOLA",
      exif: "35MM F/1.4 · 1/125S · ISO 800",
    },
  },
  gallerySection: {
    indexLabel: "02 / SELECTED WORKS (2024–2026)",
    heading: "Curated Masonry Archive",
    subheading:
      "Every frame is graded in-house with custom silver-halide colour profiles. Select a discipline or open any plate for technical EXIF notes.",
    categories: ["All", "Weddings", "Editorial", "Architecture", "Portraits"],
    items: [
      {
        id: "frame-01",
        title: "Sandstone Threshold, City Palace Courtyard",
        category: "Weddings",
        location: "Udaipur, Rajasthan",
        year: "2026",
        image: "/images/hero-udaipur-arch.jpg",
        alt: "Bridal silhouette in crimson silk veil framed by carved sandstone palace archway",
        aspect: "3/4",
        exif: {
          camera: "Hasselblad 500C/M",
          lens: "Carl Zeiss Planar 80mm f/2.8",
          settings: "1/500s · f/2.8 · ISO 400",
          stock: "Kodak Portra 400",
        },
        caption:
          "Captured ten minutes before sunset as late-afternoon light swept across the inner colonnade.",
      },
      {
        id: "frame-02",
        title: "Monsoon Courtyards, Assagao Residence",
        category: "Architecture",
        location: "North Goa",
        year: "2025",
        image: "/images/gallery-goa-monsoon.jpg",
        alt: "Tropical modernist concrete and teakwood courtyard villa in Goa reflecting amber light in rain-wet basalt",
        aspect: "4/3",
        exif: {
          camera: "Fujifilm GFX 100S",
          lens: "GF 23mm f/4 R LM WR",
          settings: "1/15s · f/8 · ISO 200",
          stock: "Medium Format RAW",
        },
        caption:
          "Architectural twilight study balancing raw shuttered concrete against teakwood warmth after a coastal downpour.",
      },
      {
        id: "frame-03",
        title: "Jasmine, Brass & Indigo Handloom",
        category: "Weddings",
        location: "Jodhpur, Rajasthan",
        year: "2026",
        image: "/images/gallery-wedding-details.jpg",
        alt: "Henna-adorned hands holding antique brass kaleere and fresh mogra jasmine garlands over dark indigo silk",
        aspect: "2/3",
        exif: {
          camera: "Leica M6 TTL",
          lens: "Summilux-M 50mm f/1.4",
          settings: "1/250s · f/2.0 · ISO 400",
          stock: "Kodak Portra 400",
        },
        caption:
          "Quiet pre-ceremony preparation photographed solely in north-facing window light.",
      },
      {
        id: "frame-04",
        title: "Ballard Estate Cobalt Study",
        category: "Editorial",
        location: "Fort, Mumbai",
        year: "2025",
        image: "/images/gallery-mumbai-editorial.jpg",
        alt: "Figure in billowing cobalt linen coat walking past sunlit stone colonnades in Mumbai",
        aspect: "3/4",
        exif: {
          camera: "Leica SL2-S",
          lens: "APO-Summicron 35mm f/2",
          settings: "1/1000s · f/4.0 · ISO 160",
          stock: "Custom Silver Chrome LUT",
        },
        caption:
          "Autumn lookbook campaign examining hand-dyed indigo linen against Mumbai heritage limestone.",
      },
      {
        id: "frame-05",
        title: "Pichola Dusk & Floating Diyas",
        category: "Weddings",
        location: "Udaipur, Rajasthan",
        year: "2025",
        image: "/images/gallery-jaipur-dusk.jpg",
        alt: "Ceremony mandap pavilion beside Lake Pichola illuminated by brass lanterns and floating earthen lamps",
        aspect: "16/9",
        exif: {
          camera: "Fujifilm GFX 100S",
          lens: "GF 32-64mm f/4",
          settings: "1/60s · f/4.0 · ISO 800",
          stock: "Medium Format RAW",
        },
        caption:
          "Blue-hour wide plate prior to the evening pheras overlooking the western shoreline.",
      },
      {
        id: "frame-06",
        title: "Mudra in Tussar & Safelight",
        category: "Portraits",
        location: "Kala Ghoda Studio, Mumbai",
        year: "2026",
        image: "/images/gallery-portrait-silhouette.jpg",
        alt: "Backlit studio portrait silhouette of a classical dancer's hand mudra and handwoven tussar silk saree",
        aspect: "1/1",
        exif: {
          camera: "Hasselblad X2D 100C",
          lens: "XCD 90mm f/2.5V",
          settings: "1/200s · f/2.8 · ISO 100",
          stock: "Single-Source Tungsten Strobe",
        },
        caption:
          "From the ongoing monograph 'Form & Resonance' documenting contemporary classical artists.",
      },
      {
        id: "frame-07",
        title: "Diagonal Light, Amber Stepwell",
        category: "Architecture",
        location: "Jaipur, Rajasthan",
        year: "2025",
        image: "/images/gallery-stepwell-light.jpg",
        alt: "Geometric sandstone baori stepwell stairs divided by sharp diagonal afternoon sunlight and cool indigo shadows",
        aspect: "3/4",
        exif: {
          camera: "Fujifilm GFX 100S",
          lens: "GF 45mm f/2.8",
          settings: "1/400s · f/11 · ISO 100",
          stock: "Medium Format RAW",
        },
        caption:
          "Solar geometry study recorded at 15:40 IST when shadow bisects the central flight of steps.",
      },
    ],
  },
  aboutSection: {
    indexLabel: "03 / THE STUDIO PRACTICE",
    heading: "Unrushed documentary craft meets darkroom discipline.",
    narrative: [
      "Founded by Arjun Malhotra in Mumbai's Kala Ghoda art precinct, Kala & Silver Studio works at the intersection of editorial reportage and fine-art printmaking.",
      "We accept only 18 wedding and commercial commissions each year so every project receives dedicated creative direction, hand-processed 120mm film alongside 100-megapixel medium format capture, and heirloom cotton-rag print editions.",
    ],
    image: "/images/studio-craft-stilllife.jpg",
    imageAlt:
      "Medium format film camera, brass contact loupe, 120mm film rolls, and silver gelatin prints on dark slate",
    imageCaption: "IN-HOUSE ARCHIVAL WORKFLOW · KALA GHODA DARKROOM",
    pillars: [
      {
        index: "01",
        title: "Hybrid Digital & 120mm Film",
        description:
          "Every full-day commission blends 100MP medium-format clarity with genuine Kodak Portra and Ilford silver-halide film rolls.",
        spec: "GFX 100S · HASSELBLAD 500C/M",
      },
      {
        index: "02",
        title: "Bespoke Colour Architecture",
        description:
          "Zero off-the-shelf presets. Each wedding or architectural series is calibrated to the stone, textiles, and monsoon or desert light of its location.",
        spec: "16-BIT ARCHIVAL TIFF PIPELINE",
      },
      {
        index: "03",
        title: "Museum-Grade Print Editions",
        description:
          "Delivered in linen-bound archival clamshell boxes printed on 310gsm Hahnemühle cotton rag with pigment inks rated for 100+ years.",
        spec: "HAND-NUMBERED FOLIO BOX",
      },
    ],
    kitList: [
      "Hasselblad X2D 100C & 500C/M",
      "Fujifilm GFX 100S Medium Format",
      "Leica M6 TTL 35mm Rangefinder",
      "Profoto B10X Location Lighting",
    ],
  },
  packagesSection: {
    indexLabel: "04 / COMMISSION PACKAGES",
    heading: "Transparent Investment Tiers",
    subheading:
      "Structured commissions for intimate portraits, architectural monographs, and multi-day destination celebrations. Travel across India billed at actuals.",
    currencyNote: "All prices in INR · Exclusive of 18% GST · Custom multi-city retainers available",
    tiers: [
      {
        id: "editorial-session",
        code: "TIER 01 / STUDIO & LOCATION",
        name: "Editorial & Portrait Folio",
        tagline: "For designers, founders, architectural interiors, and intimate couple sessions.",
        priceInr: "₹48,000",
        duration: "Half-day (up to 4 hours)",
        deliverables: [
          "1 lead photographer + lighting assistant",
          "Up to 65 curated high-resolution digital plates",
          "2 rolls of 120mm medium format film included",
          "Private password-protected online proof gallery",
          "5 museum cotton-rag 8×10 archival prints",
        ],
        turnaround: "10 business days",
      },
      {
        id: "signature-wedding",
        code: "TIER 02 / MOST COMMISSIONED",
        name: "Intimate Wedding Weekend",
        tagline: "Complete visual storytelling for 2-day heritage celebrations and coastal weddings.",
        priceInr: "₹1,65,000",
        duration: "2 full days (up to 16 hours total)",
        featured: true,
        deliverables: [
          "Lead photographer + senior documentary second shooter",
          "450+ hand-graded editorial & candid plates",
          "6 rolls of 35mm & 120mm film (developed & scanned)",
          "Next-morning 15-frame editorial preview dispatch",
          "Handcrafted linen archival box with 30 fine-art prints",
        ],
        turnaround: "4 weeks",
      },
      {
        id: "destination-archive",
        code: "TIER 03 / COMPLETE MONOGRAPH",
        name: "Destination Archive",
        tagline: "Full-spectrum multi-day coverage for grand palace weddings and brand campaigns.",
        priceInr: "₹3,10,000",
        duration: "3–4 days (unlimited event coverage)",
        deliverables: [
          "3-member photography team + dedicated lighting tech",
          "900+ bespoke graded plates + fine-art monochrome set",
          "12 rolls of Kodak Portra & Ilford HP5 film",
          "Bespoke 140-page Italian linen lay-flat coffee-table book",
          "Pre-wedding portrait session in Mumbai, Goa, or Jaipur",
        ],
        turnaround: "6 weeks",
      },
    ],
    addons: [
      { name: "Additional Documentary Photographer (Per Day)", priceInr: "₹28,000" },
      { name: "Extra 120mm Medium Format Film Pack (5 Rolls + Lab)", priceInr: "₹18,500" },
      { name: "Heirloom Lay-Flat Linen Album (40 Spreads)", priceInr: "₹36,000" },
      { name: "Same-Day Curated Press/Family Slideshow (25 Frames)", priceInr: "₹22,000" },
    ],
  },
  testimonialsSection: {
    indexLabel: "05 / CLIENT NOTES & PRESS",
    heading: "Words from Patrons & Editors",
    pressMentions: [
      "VOGUE INDIA",
      "ARCHITECTURAL DIGEST",
      "CONDE NAST TRAVELLER",
      "ELLE DECOR INDIA",
      "PLATFORM MAGAZINE",
    ],
    notes: [
      {
        id: "note-01",
        quote:
          "Arjun photographed our Udaipur pheras without ever interrupting a single moment. Opening the linen print box felt like holding stills from an arthouse film.",
        client: "Meera & Rohan Singhania",
        commission: "Destination Archive — Lake Pichola",
        city: "Udaipur",
      },
      {
        id: "note-02",
        quote:
          "Few photographers understand monsoon light and raw concrete together. Our Assagao villa plates were published verbatim with zero retouching requested.",
        client: "Studio Vastu & Associates",
        commission: "Architectural Monograph",
        city: "Goa",
      },
      {
        id: "note-03",
        quote:
          "Calm presence on set, razor-sharp Swiss editorial eye, and film tones that gave our handloom campaign genuine soul.",
        client: "Nandini Rao, Creative Director",
        commission: "Editorial Lookbook",
        city: "Mumbai",
      },
    ],
  },
  bookingSection: {
    indexLabel: "06 / BOOKING ENQUIRY & STUDIO",
    heading: "Reserve Your Dates",
    subheading:
      "Share your event dates, city, and preferred tier. We respond within 24 hours with availability and a tailored shoot schedule.",
    cities: ["Mumbai", "Goa", "Udaipur", "Jaipur", "New Delhi", "Bengaluru", "International"],
    shootTypes: [
      "Wedding Celebration",
      "Editorial / Fashion Campaign",
      "Architecture & Interiors",
      "Portrait Monograph",
    ],
    budgetRanges: ["₹45,000 – ₹90,000", "₹1,00,000 – ₹2,00,000", "₹2,00,000 – ₹3,50,000+"],
  },
  contact: {
    email: "studio@kalaandsilver.example.com",
    phoneDisplay: "+91 98204 11234",
    whatsappNumber: "919820411234",
    whatsappDefaultMessage:
      "Hello Kala & Silver Studio! I would love to enquire about photography availability and packages.",
    studioAddress:
      "Suite 4B, Rampart Row, Kala Ghoda, Fort, Mumbai, Maharashtra 400001",
    studioHours: "Tue – Sat · 10:30 AM – 6:30 PM IST (By Appointment)",
    instagramHandle: "@kalaandsilver.studio",
    instagramUrl: "https://instagram.com",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Kala+Ghoda,+Fort,+Mumbai,+Maharashtra+400001&output=embed",
  },
  footer: {
    copyright: "© 2026 Kala & Silver Studio. All photographs and archival plates reserved.",
    note: "Crafted for discerning photographers, visual directors & heritage studios.",
  },
};
