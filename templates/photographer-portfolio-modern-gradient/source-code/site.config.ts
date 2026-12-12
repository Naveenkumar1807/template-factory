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
  details: {
    camera: string;
    lens: string;
    exposure: string;
    medium: string;
  };
  caption: string;
}

export interface FeaturedStory {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  location: string;
  year: string;
  summary: string;
  image: string;
  alt: string;
  framesCount: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  highlight: string;
}

export type PackageMode = "elopement" | "multiday";

export interface PackageTier {
  id: string;
  mode: PackageMode;
  label: string;
  name: string;
  tagline: string;
  priceInr: string;
  duration: string;
  featured?: boolean;
  deliverables: string[];
  turnaround: string;
}

export interface ClientNote {
  id: string;
  quote: string;
  client: string;
  role: string;
  commission: string;
  city: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    founder: string;
    locationLabel: string;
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
      primarySoft: string;
    };
    dark: {
      bg: string;
      surface: string;
      elevated: string;
      text: string;
      muted: string;
      border: string;
      primary: string;
      primarySoft: string;
    };
  };
  navigation: {
    links: { label: string; href: string }[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    headline: string;
    highlightWord: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  trustStrip: {
    summary: string;
    publications: string[];
  };
  storiesSection: {
    heading: string;
    subheading: string;
    stories: FeaturedStory[];
  };
  processSection: {
    heading: string;
    subheading: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    steps: ProcessStep[];
  };
  gallerySection: {
    heading: string;
    subheading: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  testimonialsSection: {
    heading: string;
    subheading: string;
    notes: ClientNote[];
  };
  packagesSection: {
    heading: string;
    subheading: string;
    currencyNote: string;
    modeLabels: Record<PackageMode, { label: string; subtitle: string }>;
    tiers: PackageTier[];
    addons: { name: string; priceInr: string }[];
  };
  faqSection: {
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  bookingSection: {
    heading: string;
    subheading: string;
    ctaBandTitle: string;
    ctaBandSubtitle: string;
    cities: string[];
    shootTypes: string[];
  };
  contact: {
    email: string;
    phoneDisplay: string;
    whatsappNumber: string; // International format without '+' or spaces
    whatsappFloatingLabel: string;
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
    shortName: "Kala & Silver",
    founder: "Arjun Malhotra",
    locationLabel: "Kala Ghoda, Mumbai · India",
    tagline:
      "Fine-art wedding narratives, editorial campaigns, and architectural monographs captured on medium format digital and film across India.",
    established: "Est. 2018",
  },
  seo: {
    title:
      "Kala & Silver Studio | Fine-Art Photographer Portfolio — Mumbai, Goa & Udaipur",
    description:
      "Archival wedding stories, editorial campaigns, and architectural studies captured on medium format digital and 120mm film across India. Explore the archive, INR commission tiers, and reserve dates.",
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
      muted: "#525660",
      border: "#DCD7CE",
      primary: "#3B4CCA", // Malabar Indigo
      primarySoft: "#6366F1",
    },
    dark: {
      bg: "#0A0B0E",
      surface: "#12141A",
      elevated: "#181B23",
      text: "#F4F2EE",
      muted: "#9FA5B2",
      border: "#252935",
      primary: "#818CF8", // Luminous Malabar Indigo
      primarySoft: "#A5B4FC",
    },
  },
  navigation: {
    links: [
      { label: "Stories", href: "#stories" },
      { label: "Process", href: "#process" },
      { label: "Archive", href: "#archive" },
      { label: "Packages", href: "#packages" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Book a Date",
    ctaHref: "#booking",
  },
  hero: {
    headline: "Light held in silver &",
    highlightWord: "indigo.",
    subheadline:
      "Intimate heritage weddings, architectural monographs, and tactile editorial portraits captured on medium format digital and 120mm film across India.",
    primaryCta: "Explore Archive",
    secondaryCta: "Reserve 2026–27",
    image: "/images/hero-udaipur-arch.jpg",
    imageAlt:
      "Bride silhouette framed inside an ornate sandstone palace archway in Udaipur at golden hour",
  },
  trustStrip: {
    summary: "180+ Commissions · 14 Exhibitions · 18 Annual Dates",
    publications: [
      "Vogue India",
      "Architectural Digest",
      "Condé Nast Traveller",
      "Elle Decor India",
      "Platform Magazine",
    ],
  },
  storiesSection: {
    heading: "Featured Commission Series",
    subheading:
      "Selected multi-plate monographs spanning sandstone courtyards in Rajasthan, monsoon concrete in Goa, and studio portraiture in Mumbai.",
    stories: [
      {
        id: "story-udaipur",
        title: "Solstice at Lake Pichola",
        category: "Weddings",
        location: "Udaipur, Rajasthan",
        year: "2026",
        summary:
          "Three days of twilight pheras, handwoven crimson silk, and candlelit marble mandaps along the western shoreline.",
        image: "/images/gallery-jaipur-dusk.jpg",
        alt: "Marble wedding pavilion lit by brass lanterns and floating diyas beside Lake Pichola at twilight",
        framesCount: "48 Plates · 120mm & Digital",
      },
      {
        id: "story-goa",
        title: "Assagao Monsoon Concrete",
        category: "Architecture",
        location: "North Goa",
        year: "2025",
        summary:
          "An architectural light study capturing raw shuttered concrete, laterite walls, and teakwood reflections after coastal rain.",
        image: "/images/gallery-goa-monsoon.jpg",
        alt: "Tropical modernist concrete and teakwood courtyard villa in Goa reflecting amber light in rain-wet basalt",
        framesCount: "26 Plates · Medium Format",
      },
      {
        id: "story-mumbai",
        title: "Ballard Estate Cobalt",
        category: "Editorial",
        location: "Fort, Mumbai",
        year: "2025",
        summary:
          "Movement, hand-dyed indigo linen, and early-morning limestone colonnades photographed for an independent design house.",
        image: "/images/gallery-mumbai-editorial.jpg",
        alt: "Figure in billowing cobalt linen coat walking past sunlit stone colonnades in Mumbai",
        framesCount: "34 Plates · 35mm & Digital",
      },
      {
        id: "story-jaipur",
        title: "Solar Geometry, Amber Baori",
        category: "Architecture",
        location: "Jaipur, Rajasthan",
        year: "2025",
        summary:
          "Stepped sandstone shadowlines recorded over six hours to isolate the precise moment afternoon sun bisects the well.",
        image: "/images/gallery-stepwell-light.jpg",
        alt: "Geometric sandstone baori stepwell stairs divided by sharp diagonal afternoon sunlight and cool indigo shadows",
        framesCount: "18 Plates · Medium Format",
      },
    ],
  },
  processSection: {
    heading: "From first scout to cotton-rag folio.",
    subheading:
      "We limit our studio to eighteen commissions each year so every wedding, residence, or campaign receives unhurried creative direction and darkroom discipline.",
    image: "/images/studio-craft-stilllife.jpg",
    imageAlt:
      "Medium format film camera, brass contact loupe, 120mm film rolls, and silver gelatin prints on dark slate",
    imageCaption: "Kala Ghoda Studio · Hybrid 100MP Digital & 120mm Film Workflow",
    steps: [
      {
        step: "01",
        title: "Creative Treatment",
        description:
          "We align on visual references, colour moodboards, wardrobe textures, and a calm timeline that leaves room for unscripted moments.",
        highlight: "Pre-shoot direction & palette notes",
      },
      {
        step: "02",
        title: "Location & Light Scout",
        description:
          "Before cameras roll, we walk the courtyard, mandap, or residence at the exact sun angle of your schedule to map shadow and reflector positions.",
        highlight: "Sun-path & venue walkthrough",
      },
      {
        step: "03",
        title: "Analog & Digital Capture",
        description:
          "Each commission pairs 100-megapixel medium format digital clarity with genuine Kodak Portra and Ilford silver-halide film frames.",
        highlight: "GFX 100S & Hasselblad 120mm",
      },
      {
        step: "04",
        title: "Archival Delivery",
        description:
          "Every selected plate is graded in-house without generic presets, delivered via private gallery and 310gsm Hahnemühle cotton-rag folios.",
        highlight: "Museum-grade print editions",
      },
    ],
  },
  gallerySection: {
    heading: "Curated Masonry Archive",
    subheading:
      "Filter by discipline or open any photograph to inspect location notes, optical details, and request a similar commission.",
    categories: ["All", "Weddings", "Editorial", "Architecture", "Portraits"],
    items: [
      {
        id: "frame-01",
        title: "Sandstone Threshold, City Palace",
        category: "Weddings",
        location: "Udaipur, Rajasthan",
        year: "2026",
        image: "/images/hero-udaipur-arch.jpg",
        alt: "Bridal silhouette in crimson silk veil framed by carved sandstone palace archway",
        aspect: "3/4",
        details: {
          camera: "Hasselblad 500C/M",
          lens: "Carl Zeiss Planar 80mm f/2.8",
          exposure: "1/500s · f/2.8 · ISO 400",
          medium: "Kodak Portra 400 (120mm)",
        },
        caption:
          "Captured ten minutes before sunset as late-afternoon light swept across the inner sandstone colonnade.",
      },
      {
        id: "frame-02",
        title: "Monsoon Courtyards, Assagao",
        category: "Architecture",
        location: "North Goa",
        year: "2025",
        image: "/images/gallery-goa-monsoon.jpg",
        alt: "Tropical modernist concrete and teakwood courtyard villa in Goa reflecting amber light in rain-wet basalt",
        aspect: "4/3",
        details: {
          camera: "Fujifilm GFX 100S",
          lens: "GF 23mm f/4 R LM WR",
          exposure: "1/15s · f/8 · ISO 200",
          medium: "100MP Medium Format RAW",
        },
        caption:
          "Architectural twilight study balancing raw shuttered concrete against warm teakwood immediately after a coastal downpour.",
      },
      {
        id: "frame-03",
        title: "Jasmine, Brass & Indigo Silk",
        category: "Weddings",
        location: "Jodhpur, Rajasthan",
        year: "2026",
        image: "/images/gallery-wedding-details.jpg",
        alt: "Henna-adorned hands holding antique brass kaleere and fresh mogra jasmine garlands over dark indigo silk",
        aspect: "2/3",
        details: {
          camera: "Leica M6 TTL",
          lens: "Summilux-M 50mm f/1.4",
          exposure: "1/250s · f/2.0 · ISO 400",
          medium: "Kodak Portra 400 (35mm)",
        },
        caption:
          "Quiet pre-ceremony preparation photographed exclusively in north-facing courtyard window light.",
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
        details: {
          camera: "Leica SL2-S",
          lens: "APO-Summicron 35mm f/2",
          exposure: "1/1000s · f/4.0 · ISO 160",
          medium: "Full-Frame Digital Grade",
        },
        caption:
          "Autumn lookbook study examining hand-dyed indigo linen against Mumbai heritage limestone arches.",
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
        details: {
          camera: "Fujifilm GFX 100S",
          lens: "GF 32-64mm f/4",
          exposure: "1/60s · f/4.0 · ISO 800",
          medium: "100MP Medium Format RAW",
        },
        caption:
          "Blue-hour wide plate recorded minutes before the evening pheras overlooking the western shoreline.",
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
        details: {
          camera: "Hasselblad X2D 100C",
          lens: "XCD 90mm f/2.5V",
          exposure: "1/200s · f/2.8 · ISO 100",
          medium: "Single-Source Studio Strobe",
        },
        caption:
          "From the ongoing monograph Form & Resonance documenting contemporary classical movement artists.",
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
        details: {
          camera: "Fujifilm GFX 100S",
          lens: "GF 45mm f/2.8",
          exposure: "1/400s · f/11 · ISO 100",
          medium: "100MP Medium Format RAW",
        },
        caption:
          "Solar geometry study recorded at 15:40 IST when shadow bisects the central flight of carved steps.",
      },
      {
        id: "frame-08",
        title: "Silver Halide Table, Kala Ghoda",
        category: "Editorial",
        location: "Mumbai, Maharashtra",
        year: "2026",
        image: "/images/studio-craft-stilllife.jpg",
        alt: "Medium format film camera, brass contact loupe, 120mm film rolls, and silver gelatin prints on dark slate",
        aspect: "4/3",
        details: {
          camera: "Hasselblad X2D 100C",
          lens: "XCD 55mm f/2.5V",
          exposure: "1/125s · f/5.6 · ISO 64",
          medium: "100MP Medium Format RAW",
        },
        caption:
          "Contact sheets, 120mm medium format film rolls, and archival cotton-rag test proofs inside our Fort darkroom.",
      },
    ],
  },
  testimonialsSection: {
    heading: "Words from couples & creative directors",
    subheading:
      "Reflections from families, architects, and fashion houses we have collaborated with across India.",
    notes: [
      {
        id: "note-01",
        quote:
          "Arjun photographed our Udaipur pheras without ever interrupting a single ritual. Opening the linen print box weeks later felt like holding stills from an arthouse film.",
        client: "Meera & Rohan Singhania",
        role: "Private Wedding Commission",
        commission: "Destination Archive — Lake Pichola",
        city: "Udaipur",
      },
      {
        id: "note-02",
        quote:
          "Few architectural photographers understand monsoon light and raw shuttered concrete together. Our Assagao residence plates were published verbatim with zero retouching.",
        client: "Vikramaditya Nair",
        role: "Principal, Studio Vastu & Associates",
        commission: "Architectural Monograph",
        city: "Goa",
      },
      {
        id: "note-03",
        quote:
          "Calm presence on set, razor-sharp Swiss compositional instinct, and film tones that gave our handloom autumn collection genuine editorial soul.",
        client: "Nandini Rao",
        role: "Creative Director, Indigo Loom",
        commission: "Editorial Lookbook",
        city: "Mumbai",
      },
      {
        id: "note-04",
        quote:
          "From our pre-dawn light scout in Jaipur to the final hand-numbered folio box, every conversation felt deeply thoughtful and completely unhurried.",
        client: "Ananya & Kabir Kapoor",
        role: "Intimate Heritage Celebration",
        commission: "Heritage Elopement",
        city: "Jaipur",
      },
    ],
  },
  packagesSection: {
    heading: "Transparent Commission Tiers",
    subheading:
      "Choose between focused single-day elopement or editorial sessions and comprehensive multi-day destination archives. Travel outside Mumbai is billed at actuals.",
    currencyNote:
      "All prices in INR · Exclusive of 18% GST · Custom multi-city retainers available",
    modeLabels: {
      elopement: {
        label: "Elopement & Editorial",
        subtitle: "Half-day & single-day shoots, architecture & portraits",
      },
      multiday: {
        label: "Multi-Day Celebrations",
        subtitle: "2 to 4-day heritage weddings & full brand campaigns",
      },
    },
    tiers: [
      {
        id: "portrait-monograph",
        mode: "elopement",
        label: "Studio & Location",
        name: "Editorial & Portrait Folio",
        tagline:
          "Tailored for founders, designers, classical artists, and intimate couple portraits.",
        priceInr: "₹48,000",
        duration: "Half-day · Up to 4 hours",
        deliverables: [
          "Lead photographer + lighting assistant",
          "Up to 65 hand-graded high-resolution digital plates",
          "2 rolls of 120mm medium format film included",
          "Private password-protected gallery",
          "5 museum cotton-rag 8×10 archival prints",
        ],
        turnaround: "10 business days",
      },
      {
        id: "elopement-story",
        mode: "elopement",
        label: "Most Requested",
        name: "Intimate Elopement & Registry",
        tagline:
          "Full-day documentary storytelling for courtyard vows, temple ceremonies, and coastal elopements.",
        priceInr: "₹95,000",
        duration: "Full day · Up to 9 hours",
        featured: true,
        deliverables: [
          "Lead photographer + documentary second shooter",
          "240+ curated colour & monochrome digital plates",
          "4 rolls of Kodak Portra 35mm & 120mm film",
          "Next-morning 12-frame editorial preview dispatch",
          "Linen keepsake box with 20 archival prints",
        ],
        turnaround: "3 weeks",
      },
      {
        id: "architectural-study",
        mode: "elopement",
        label: "Spaces & Hospitality",
        name: "Architectural Monograph",
        tagline:
          "Dawn-to-twilight spatial documentation for residences, boutique hotels, and design studios.",
        priceInr: "₹78,000",
        duration: "Full sun-cycle · 1 to 2 days",
        deliverables: [
          "Tilt-shift & 100MP medium format capture",
          "35+ perspective-corrected editorial plates",
          "Golden hour, blue hour & interior detail sets",
          "Commercial & press publication usage licence",
          "Color-calibrated 16-bit TIFF master archive",
        ],
        turnaround: "12 business days",
      },
      {
        id: "signature-wedding",
        mode: "multiday",
        label: "Two-Day Heritage",
        name: "Intimate Wedding Weekend",
        tagline:
          "Complete visual storytelling for 2-day palace celebrations, Goa villas, and coastal weekends.",
        priceInr: "₹1,65,000",
        duration: "2 full days · Up to 16 hours",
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
        mode: "multiday",
        label: "Signature Archive",
        name: "Destination Palace Archive",
        tagline:
          "Full-spectrum multi-day coverage for grand Udaipur, Jaipur, or international celebrations.",
        priceInr: "₹3,10,000",
        duration: "3–4 days · Unlimited event coverage",
        featured: true,
        deliverables: [
          "3-member photography team + dedicated lighting tech",
          "900+ bespoke graded plates + monochrome fine-art set",
          "12 rolls of Kodak Portra & Ilford HP5 film",
          "140-page Italian linen lay-flat coffee-table book",
          "Pre-wedding portrait session in Mumbai, Goa, or Jaipur",
        ],
        turnaround: "6 weeks",
      },
      {
        id: "campaign-retainer",
        mode: "multiday",
        label: "Commercial & Couture",
        name: "Editorial Campaign Production",
        tagline:
          "Multi-location fashion, textile, and hospitality campaigns with end-to-end light direction.",
        priceInr: "₹2,40,000",
        duration: "3 production days",
        deliverables: [
          "Lead editorial photographer + 2 lighting assistants",
          "Tethered on-set colour grading workstation",
          "120+ final retouched high-resolution campaign plates",
          "8 rolls of medium format film for lookbook inserts",
          "Full global print, billboard & digital usage rights",
        ],
        turnaround: "2 weeks",
      },
    ],
    addons: [
      {
        name: "Additional Documentary Photographer (Per Day)",
        priceInr: "₹28,000",
      },
      {
        name: "Extra 120mm Medium Format Film Pack (5 Rolls + Lab)",
        priceInr: "₹18,500",
      },
      {
        name: "Heirloom Lay-Flat Linen Album (40 Spreads)",
        priceInr: "₹36,000",
      },
      {
        name: "Same-Day Curated Press/Family Slideshow (25 Frames)",
        priceInr: "₹22,000",
      },
    ],
  },
  faqSection: {
    heading: "Questions, Travel & Print Rights",
    subheading:
      "Clear answers on destination logistics, film processing timelines, and archival licensing before you enquire.",
    items: [
      {
        id: "faq-travel",
        question: "Do you travel outside Mumbai for weddings and architectural shoots?",
        answer:
          "Yes. Roughly 70% of our commissions take place across Udaipur, Jaipur, Goa, New Delhi, Bengaluru, and coastal Kerala, as well as international destinations. Economy flights and accommodation for the crew are billed at actuals with zero hidden markups.",
      },
      {
        id: "faq-turnaround",
        question: "How soon do we receive our preview frames and final gallery?",
        answer:
          "For weddings, we dispatch a curated 12–15 frame editorial preview the very next morning so you can share moments with family immediately. Full digital galleries and scanned 120mm film plates are delivered within 3–6 weeks depending on your tier; architectural and commercial campaigns turn around in 10–14 business days.",
      },
      {
        id: "faq-film",
        question: "Why do you still shoot 120mm and 35mm analog film alongside digital?",
        answer:
          "Medium format film handles harsh Indian afternoon sunlight, crimson bridal textiles, and candlelit sandstone differently from any digital sensor. We process and scan every roll at specialist labs so your digital and film frames sit seamlessly side by side.",
      },
      {
        id: "faq-rights",
        question: "What print and personal usage rights are included?",
        answer:
          "Every private wedding and portrait commission includes lifetime personal printing and sharing rights for you and your families at full 100MP/full-frame resolution, with zero watermarks. Commercial and architectural packages include clear editorial, portfolio, and press publication licensing.",
      },
      {
        id: "faq-booking",
        question: "How far in advance should we reserve our dates?",
        answer:
          "Because we accept only 18 commissions per calendar year, peak winter wedding dates (November through February) are typically reserved 6 to 10 months ahead. A 35% retainer confirms your dates on our studio calendar.",
      },
    ],
  },
  bookingSection: {
    heading: "Reserve Your Dates",
    subheading:
      "Share your event dates, city, and preferred tier. We respond within 24 hours with availability and a tailored creative schedule.",
    ctaBandTitle: "Ready to shape something enduring?",
    ctaBandSubtitle:
      "Now booking Q4 2026 & Q1 2027 destination weddings, architectural monographs, and studio portraits.",
    cities: [
      "Mumbai",
      "Goa",
      "Udaipur",
      "Jaipur",
      "New Delhi",
      "Bengaluru",
      "International",
    ],
    shootTypes: [
      "Wedding Celebration",
      "Editorial / Fashion Campaign",
      "Architecture & Interiors",
      "Portrait Monograph",
    ],
  },
  contact: {
    email: "studio@kalaandsilver.example.com",
    phoneDisplay: "+91 98204 11234",
    whatsappNumber: "919820411234",
    whatsappFloatingLabel: "WhatsApp Studio",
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
    copyright:
      "© 2026 Kala & Silver Studio. All photographs and archival plates reserved.",
    note: "Fine-art photography studio · Mumbai, Goa & Udaipur.",
  },
};
