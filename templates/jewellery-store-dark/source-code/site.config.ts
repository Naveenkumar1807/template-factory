export interface PaletteTheme {
  canvas: string;
  surface: string;
  card: string;
  textPrimary: string;
  textMuted: string;
  border: string;
  accentPrimary: string;
  accentSecondary: string;
}

export interface CollectionPiece {
  id: string;
  sku: string;
  name: string;
  category: "Bridal Polki" | "22K Gold" | "Solitaire Diamonds" | "Temple & Heritage";
  purity: string;
  weightGrams: string;
  priceInr: string;
  makingNote: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  badge?: string;
}

export interface LookbookChapter {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  editorialNote: string;
  image: string;
  imageAlt: string;
  orientation: "landscape" | "portrait";
  featuredPieces: {
    sku: string;
    name: string;
    spec: string;
    priceInr: string;
  }[];
}

export interface FestiveOffer {
  id: string;
  code: string;
  title: string;
  validity: string;
  benefit: string;
  terms: string;
  whatsappPrompt: string;
}

export interface CraftPillar {
  number: string;
  title: string;
  detail: string;
  standard: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    editionLabel: string;
    established: string;
    city: string;
    logoMonogram: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    ogImage: string;
    locale: string;
  };
  theme: {
    defaultMode: "dark" | "light";
    dark: PaletteTheme;
    light: PaletteTheme;
  };
  contact: {
    whatsappNumber: string; // International format without '+' or spaces, e.g. 919820011223
    displayPhone: string;
    email: string;
    defaultWhatsappMessage: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  showroom: {
    title: string;
    addressLines: string[];
    hours: {
      weekdays: string;
      sunday: string;
    };
    privateViewingNote: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  navigation: {
    links: { label: string; href: string }[];
    ctaLabel: string;
  };
  hero: {
    editionStamp: string;
    headlineLines: [string, string, string];
    leadCopy: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string };
    mainImage: string;
    mainImageAlt: string;
    mainPlateCaption: string;
    insetImage: string;
    insetImageAlt: string;
    insetPlateCaption: string;
    atelierMeta: {
      label: string;
      value: string;
    }[];
  };
  festiveOffers: {
    sectionLabel: string;
    heading: string;
    subcopy: string;
    bannerHighlight: string;
    items: FestiveOffer[];
  };
  collections: {
    sectionLabel: string;
    heading: string;
    subcopy: string;
    categories: (
      | "All"
      | "Bridal Polki"
      | "22K Gold"
      | "Solitaire Diamonds"
      | "Temple & Heritage"
    )[];
    items: CollectionPiece[];
  };
  lookbook: {
    sectionLabel: string;
    heading: string;
    subcopy: string;
    chapters: LookbookChapter[];
  };
  craft: {
    sectionLabel: string;
    heading: string;
    subcopy: string;
    pillars: CraftPillar[];
  };
  footer: {
    copyrightText: string;
    hallmarkDisclaimer: string;
    quickLinks: { label: string; href: string }[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Tarasha Atelier",
    shortName: "TARASHA",
    tagline: "Heritage Polki, 22K BIS Gold & Architectural Solitaires",
    editionLabel: "ISSUE NO. 04 · AUTUMN–BRIDAL ARCHIVE",
    established: "Est. 1998",
    city: "Kala Ghoda, Mumbai",
    logoMonogram: "T",
  },
  seo: {
    title: "Tarasha Atelier — Fine Polki, 22K Gold & Bridal Jewellery | Kala Ghoda, Mumbai",
    description:
      "Heirloom uncut polki, BIS 916 HUID 22K gold, Nakshi temple kadas, and IGI-certified solitaires handcrafted at our Kala Ghoda atelier in Mumbai.",
    keywords: [
      "Indian bridal jewellery Mumbai",
      "22K BIS hallmarked gold jewellery",
      "uncut polki choker Kala Ghoda",
      "temple gold bangles India",
      "festive gold offers Akshaya Tritiya Dhanteras",
    ],
    siteUrl: "https://tarasha-atelier.example.com",
    ogImage: "/images/hero-polki-editorial.jpg",
    locale: "en_IN",
  },
  theme: {
    defaultMode: "dark",
    dark: {
      canvas: "#0D0B0C",
      surface: "#161214",
      card: "#1E181B",
      textPrimary: "#F5EFEA",
      textMuted: "#A89C96",
      border: "#2E2528",
      accentPrimary: "#D4A373",
      accentSecondary: "#A63A3A",
    },
    light: {
      canvas: "#F9F6F2",
      surface: "#F1ECE4",
      card: "#FFFFFF",
      textPrimary: "#1A1617",
      textMuted: "#6B605C",
      border: "#DFD5C8",
      accentPrimary: "#9A6430",
      accentSecondary: "#992B2B",
    },
  },
  contact: {
    whatsappNumber: "919820011223",
    displayPhone: "+91 98200 11223",
    email: "concierge@tarasha-atelier.example.com",
    defaultWhatsappMessage:
      "Namaste Tarasha Atelier, I would like to enquire about your fine jewellery archive and book a private viewing.",
    instagramHandle: "@tarasha.atelier",
    instagramUrl: "https://instagram.com",
  },
  showroom: {
    title: "The Kala Ghoda Salon",
    addressLines: [
      "14 Rope Walk Lane, Ground Floor",
      "Kala Ghoda, Fort, Mumbai 400001",
      "Maharashtra, India",
    ],
    hours: {
      weekdays: "Tue – Sat · 11:00 AM to 7:30 PM",
      sunday: "Sun · By Private Bridal Appointment (Mon Closed)",
    },
    privateViewingNote:
      "Complimentary valet at Rampart Row. Video consultation available for NRI & outstation clients.",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Kala+Ghoda,+Fort,+Mumbai,+Maharashtra+400001&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Kala+Ghoda+Fort+Mumbai+400001",
  },
  navigation: {
    links: [
      { label: "Festive Privileges", href: "#festive-offers" },
      { label: "Collections", href: "#collections" },
      { label: "Lookbook", href: "#lookbook" },
      { label: "The Craft", href: "#craft" },
      { label: "Showroom", href: "#showroom" },
    ],
    ctaLabel: "WhatsApp Concierge",
  },
  hero: {
    editionStamp: "EDITION IV · KALA GHODA, MUMBAI · BIS 916 HUID",
    headlineLines: ["Carved in", "Obsidian", "& 22K Gold."],
    leadCopy:
      "Hand-set Bikaneri uncut polki, matte Nakshi temple kadas, and modern architectural solitaires crafted by third-generation Jaipur and Zaveri Bazaar karigars.",
    primaryCta: { label: "Explore Archive", href: "#collections" },
    secondaryCta: { label: "Enquire on WhatsApp" },
    mainImage: "/images/hero-polki-editorial.jpg",
    mainImageAlt:
      "Handcrafted 22K antique gold and uncut polki diamond bridal choker resting on dark obsidian stone",
    mainPlateCaption: "PLATE 01 — NOORANI SYNDICATE POLKI CHOKER · 64.20 G",
    insetImage: "/images/hero-inset-jhumka.jpg",
    insetImageAlt:
      "Ornate 22K gold kundan jhumka earrings with Basra-style pearl drops on dark charcoal silk",
    insetPlateCaption: "FIG. 02 — CHANDNI KUNDAN JHUMKA",
    atelierMeta: [
      { label: "Hallmark Standard", value: "BIS 916 HUID" },
      { label: "Diamond Grading", value: "IGI & SGL Certified" },
      { label: "Bespoke Lead Time", value: "3 – 5 Weeks" },
    ],
  },
  festiveOffers: {
    sectionLabel: "SEASONAL PRIVILEGES",
    heading: "Akshaya Tritiya & Bridal Trousseau",
    subcopy:
      "Transparent making privileges and locked gold-rate bookings for upcoming auspicious muhurats and winter weddings.",
    bannerHighlight: "LIVE ARCHIVE PRIVILEGE · VALID THROUGH THIS FESTIVE SEASON",
    items: [
      {
        id: "offer-zero-making",
        code: "PRIVILEGE 01",
        title: "Zero Making Charges on Select 22K Chains & Mangalsutras",
        validity: "Valid on 22K BIS HUID pieces up to 25g",
        benefit: "Save 100% on making fees",
        terms: "Applicable at our Kala Ghoda salon and confirmed WhatsApp orders.",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I would like to claim Privilege 01 (Zero Making Charges on select 22K chains & mangalsutras).",
      },
      {
        id: "offer-polki-privilege",
        code: "PRIVILEGE 02",
        title: "25% Off Making on Bridal Polki & Rani Haar Trousseau",
        validity: "Bookings above ₹3,50,000",
        benefit: "25% making waiver + complimentary styling trial",
        terms: "Includes custom thread-tassel (dori) matching and insured pan-India courier.",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I am interested in Privilege 02 (25% off making on Bridal Polki & Rani Haar Trousseau).",
      },
      {
        id: "offer-gold-rate-lock",
        code: "PRIVILEGE 03",
        title: "45-Day Gold Rate Protection Plan",
        validity: "Reserve with 20% advance",
        benefit: "Pay the lower of booking-day or delivery-day 22K rate",
        terms: "Zero penalty on exchange within 14 days of collection.",
        whatsappPrompt:
          "Namaste Tarasha Atelier, please share details for Privilege 03 (45-Day Gold Rate Protection Plan).",
      },
    ],
  },
  collections: {
    sectionLabel: "CURATED ARCHIVE",
    heading: "The 2026 Collection",
    subcopy:
      "Every ornament carries a laser-etched 6-digit HUID number and a full weight-and-stone breakup before you reserve.",
    categories: [
      "All",
      "Bridal Polki",
      "22K Gold",
      "Solitaire Diamonds",
      "Temple & Heritage",
    ],
    items: [
      {
        id: "noorani-choker",
        sku: "TR-PLK-104",
        name: "Noorani Syndicate Polki Choker",
        category: "Bridal Polki",
        purity: "22K Gold · Uncut Polki",
        weightGrams: "64.20 g net gold",
        priceInr: "₹6,85,000",
        makingNote: "Includes matching chandbali studs",
        description:
          "Flat-cut syndicate polki diamonds set in 22K kundan foil over hand-enamelled meenakari reverse work, finished with braided zari dori.",
        image: "/images/hero-polki-editorial.jpg",
        imageAlt:
          "Noorani Syndicate Polki Choker in 22K antique gold on dark obsidian slate",
        featured: true,
        badge: "ARCHIVE SIGNATURE",
      },
      {
        id: "rajwada-haar",
        sku: "TR-PLK-118",
        name: "Rajwada Garnet & Polki Rani Haar",
        category: "Bridal Polki",
        purity: "22K Gold · Polki & Burma Ruby Drops",
        weightGrams: "88.50 g gross",
        priceInr: "₹8,40,000",
        makingNote: "Customisable length (24\" – 28\")",
        description:
          "Graduated heirloom rani haar punctuated with pigeon-blood cabochon garnet drops and rose-cut polki florets.",
        image: "/images/collection-bridal-haar.jpg",
        imageAlt:
          "Rajwada 22K gold and uncut polki rani haar necklace with deep ruby accents",
        badge: "BRIDAL TROUSSEAU",
      },
      {
        id: "devika-temple-kadas",
        sku: "TR-TMP-207",
        name: "Devika Nakshi Temple Kada Pair",
        category: "Temple & Heritage",
        purity: "22K BIS 916 HUID",
        weightGrams: "52.80 g (pair)",
        priceInr: "₹4,32,000",
        makingNote: "Hinged screw clasp · Sizes 2.2 to 2.8",
        description:
          "Deep-repousse Thanjavur Nakshi relief work in antique geru finish, sculpted with lotus and peacock motifs.",
        image: "/images/collection-temple-bangles.jpg",
        imageAlt:
          "Pair of antique matte 22K gold Nakshi temple kadas on dark stone",
      },
      {
        id: "ahilya-meenakari-collar",
        sku: "TR-GLD-312",
        name: "Ahilya Jaipur Meenakari Collar",
        category: "22K Gold",
        purity: "22K Gold · Sindoor Enamel",
        weightGrams: "41.10 g net gold",
        priceInr: "₹3,58,000",
        makingNote: "Reversible wear design",
        description:
          "Kiln-fired Jaipur garnet enamel meets brushed 22K gold lattice links designed to sit flush against raw silk collars.",
        image: "/images/collection-meenakari-choker.jpg",
        imageAlt:
          "Jaipur 22K gold meenakari collar necklace with deep garnet enamel and polki accents",
        badge: "FESTIVE PICK",
      },
      {
        id: "aanya-emerald-solitaire",
        sku: "TR-DIA-401",
        name: "Aanya Emerald-Cut Solitaire Ring",
        category: "Solitaire Diamonds",
        purity: "18K Rose Gold · 1.65 ct VVS1",
        weightGrams: "4.95 g gold",
        priceInr: "₹1,95,000",
        makingNote: "IGI Certified · Custom ring sizing",
        description:
          "Step-cut emerald solitaire held in low-profile architectural eagle claws for effortless daily wear and stacked bands.",
        image: "/images/collection-solitaire-ring.jpg",
        imageAlt:
          "18K rose gold emerald-cut diamond solitaire ring standing on dark matte slate",
      },
      {
        id: "chandni-kundan-jhumka",
        sku: "TR-GLD-219",
        name: "Chandni Pearl-Drop Jhumka",
        category: "Temple & Heritage",
        purity: "22K BIS 916 HUID",
        weightGrams: "26.40 g (pair)",
        priceInr: "₹2,18,000",
        makingNote: "Includes detachable ear-chains (kaan-chain)",
        description:
          "Hand-granulated bell domes rimmed with natural freshwater seed pearls and balanced post placement for all-evening comfort.",
        image: "/images/hero-inset-jhumka.jpg",
        imageAlt:
          "22K gold kundan jhumka earrings with seed pearl drops on charcoal silk",
      },
    ],
  },
  lookbook: {
    sectionLabel: "EDITORIAL LOOKBOOK",
    heading: "Nocturne & Heritage",
    subcopy:
      "Styled against raw handloom silks, dark basalt, and warm evening light for the modern Indian wardrobe.",
    chapters: [
      {
        id: "chapter-nocturne",
        issueNumber: "CHAPTER I",
        title: "Layered Gold & Solitaire Mangalsutra",
        subtitle: "Contemporary heirloom layering for reception & cocktail evenings",
        editorialNote:
          "Designed to move seamlessly from daytime boardrooms to candlelit sangeet nights. Pairing a sculpted 22K herringbone link with a micro-beaded modern mangalsutra creates quiet authority without weight.",
        image: "/images/lookbook-spread-1.jpg",
        imageAlt:
          "Editorial still life of layered 22K gold chains, contemporary mangalsutra, and gold cuff on fluted dark marble",
        orientation: "landscape",
        featuredPieces: [
          {
            sku: "TR-GLD-502",
            name: "Veda 22K Herringbone Chain",
            spec: "18.60 g · 18 inch",
            priceInr: "₹1,54,000",
          },
          {
            sku: "TR-DIA-508",
            name: "Tara Solitaire Mangalsutra",
            spec: "18K + 0.55 ct EF-VVS",
            priceInr: "₹92,000",
          },
          {
            sku: "TR-GLD-511",
            name: "Kavya Hammered Kada Cuff",
            spec: "29.00 g · 22K Matte",
            priceInr: "₹2,38,000",
          },
        ],
      },
      {
        id: "chapter-karigar",
        issueNumber: "CHAPTER II",
        title: "Inside the Karigar Bench",
        subtitle: "Forty-two hours of hand-setting per polki medallion",
        editorialNote:
          "Every Tarasha uncut diamond is hand-mapped to wax moulds before 24K pure kundan foil is burnished around the stone bezel—locking light underneath each flat facet without glue or synthetic resin.",
        image: "/images/lookbook-spread-2.jpg",
        imageAlt:
          "Master goldsmith workbench with brass loupe, engraving chisels, and an unfinished 22K polki pendant",
        orientation: "portrait",
        featuredPieces: [
          {
            sku: "TR-BES-901",
            name: "Bespoke Family Heirloom Redesign",
            spec: "Old Gold 100% Exchange Value",
            priceInr: "Custom Quote",
          },
          {
            sku: "TR-PLK-129",
            name: "Zoya Uncut Polki Medallion Pendant",
            spec: "21.40 g · 22K + Polki",
            priceInr: "₹2,25,000",
          },
        ],
      },
    ],
  },
  craft: {
    sectionLabel: "PROVENANCE & HALLMARKS",
    heading: "The Atelier Covenant",
    subcopy:
      "Fine jewellery should carry zero ambiguity—every gram, carat, and making rupee is documented on your invoice.",
    pillars: [
      {
        number: "01",
        title: "BIS 916 HUID Verified",
        detail:
          "Every gold ornament bears the mandatory 6-character alphanumeric HUID hallmark verifiable directly on the BIS Care app.",
        standard: "22K (91.6%) & 18K (75.0%)",
      },
      {
        number: "02",
        title: "Ethically Sourced Polki",
        detail:
          "Authentic flat syndicate polki diamonds graded for clarity and zero-resin kundan setting, backed by transparent stone-weight deduction.",
        standard: "Separate Gold & Polki Billing",
      },
      {
        number: "03",
        title: "IGI & SGL Certified Diamonds",
        detail:
          "Both natural and laboratory-grown architectural solitaires arrive with laser-inscribed girdle numbers and third-party dossiers.",
        standard: "EF Colour · VVS–VS Clarity",
      },
      {
        number: "04",
        title: "100% Gold Value Buyback",
        detail:
          "Bring back any Tarasha 22K ornament at prevailing bullion rates for lifetime upgrades, resizing, or complimentary ultrasonic spa care.",
        standard: "Lifetime Atelier Care",
      },
    ],
  },
  footer: {
    copyrightText: "© 2026 Tarasha Atelier Fine Jewels Pvt. Ltd. All rights reserved.",
    hallmarkDisclaimer:
      "Sample prices shown in INR reflect prevailing bullion and making estimates and exclude 3% GST.",
    quickLinks: [
      { label: "Festive Privileges", href: "#festive-offers" },
      { label: "2026 Collection", href: "#collections" },
      { label: "Editorial Lookbook", href: "#lookbook" },
      { label: "BIS Hallmark Covenant", href: "#craft" },
    ],
  },
};
