export interface PaletteTheme {
  canvas: string;
  surface: string;
  card: string;
  textPrimary: string;
  textMuted: string;
  border: string;
  accentPrimary: string;
  accentInk: string;
}

export interface TrustCredential {
  id: string;
  icon: "shield" | "gem" | "refresh" | "lock";
  title: string;
  detail: string;
}

export interface CollectionPiece {
  id: string;
  sku: string;
  name: string;
  category:
    | "Bridal Polki"
    | "22K Gold"
    | "Solitaire Diamonds"
    | "Temple & Heritage";
  purity: string;
  weightGrams: string;
  priceInr: string;
  makingNote: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface CraftStep {
  step: string;
  title: string;
  description: string;
  highlight: string;
}

export interface LookbookSpread {
  id: string;
  chapterTitle: string;
  title: string;
  subtitle: string;
  editorialNote: string;
  image: string;
  imageAlt: string;
  orientation: "landscape" | "portrait" | "square";
  featuredPieces: {
    sku: string;
    name: string;
    spec: string;
    priceInr: string;
  }[];
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  clientName: string;
  city: string;
  commissionedPiece: string;
}

export interface OfferTier {
  id: string;
  name: string;
  category: "bridal" | "everyday";
  badge?: string;
  priceOrBenefit: string;
  priceNote: string;
  summary: string;
  inclusions: string[];
  ctaLabel: string;
  whatsappPrompt: string;
  highlighted?: boolean;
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
    tagline: string;
    established: string;
    city: string;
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
    eyebrow: string;
    title: string;
    subtitle: string;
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
    headline: string;
    headlineAccent: string;
    subline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string };
    image: string;
    imageAlt: string;
  };
  trustStrip: TrustCredential[];
  collections: {
    eyebrow: string;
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
  process: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    steps: CraftStep[];
  };
  lookbook: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    spreads: LookbookSpread[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    items: ClientTestimonial[];
  };
  pricingAndOffers: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    tabs: {
      id: "bridal" | "everyday";
      label: string;
    }[];
    items: OfferTier[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    items: FaqItem[];
  };
  booking: {
    formats: string[];
    submitLabel: string;
    successTitle: string;
    successDescription: string;
  };
  footer: {
    story: string;
    copyrightText: string;
    hallmarkDisclaimer: string;
    quickLinks: { label: string; href: string }[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Tarasha Atelier",
    shortName: "Tarasha",
    tagline: "Heritage Polki, 22K BIS Gold & Architectural Solitaires",
    established: "Est. 1998",
    city: "Kala Ghoda, Mumbai",
  },
  seo: {
    title:
      "Tarasha Atelier — Fine Polki, 22K Gold & Bridal Jewellery | Kala Ghoda, Mumbai",
    description:
      "Heirloom uncut polki, BIS 916 HUID 22K gold, Nakshi temple kadas, and IGI-certified solitaires handcrafted at our Kala Ghoda salon in Mumbai.",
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
      accentInk: "#0D0B0C",
    },
    light: {
      canvas: "#F9F6F2",
      surface: "#F1ECE4",
      card: "#FFFFFF",
      textPrimary: "#1A1617",
      textMuted: "#6B605C",
      border: "#DFD5C8",
      accentPrimary: "#9E6B38",
      accentInk: "#FFFFFF",
    },
  },
  contact: {
    whatsappNumber: "919820011223",
    displayPhone: "+91 98200 11223",
    email: "concierge@tarasha-atelier.example.com",
    defaultWhatsappMessage:
      "Namaste Tarasha Atelier, I would like to enquire about your fine jewellery collection and schedule a private viewing.",
    instagramHandle: "@tarasha.atelier",
    instagramUrl: "https://instagram.com",
  },
  showroom: {
    eyebrow: "Private Salon & Appointments",
    title: "Visit the Kala Ghoda Salon",
    subtitle:
      "Experience our bridal archive in private chambers over filter kaapi, or schedule a high-definition video trial with our senior gemologists.",
    addressLines: [
      "14 Rope Walk Lane, Ground Floor",
      "Kala Ghoda, Fort, Mumbai 400001",
      "Maharashtra, India",
    ],
    hours: {
      weekdays: "Tuesday – Saturday · 11:00 AM to 7:30 PM",
      sunday: "Sunday · By Private Bridal Appointment (Monday Closed)",
    },
    privateViewingNote:
      "Complimentary valet parking at Rampart Row. Insured pan-India delivery and NRI video consultations available.",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Kala+Ghoda,+Fort,+Mumbai,+Maharashtra+400001&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Kala+Ghoda+Fort+Mumbai+400001",
  },
  navigation: {
    links: [
      { label: "Collections", href: "#collections" },
      { label: "The Craft", href: "#process" },
      { label: "Lookbook", href: "#lookbook" },
      { label: "Privileges", href: "#offers" },
      { label: "Showroom", href: "#showroom" },
    ],
    ctaLabel: "WhatsApp Concierge",
  },
  hero: {
    headline: "Carved in Obsidian",
    headlineAccent: "& 22K Gold.",
    subline:
      "Hand-set Bikaneri uncut polki, matte Nakshi temple kadas, and architectural solitaires crafted by third-generation Jaipur and Zaveri Bazaar karigars.",
    primaryCta: { label: "Explore Collections", href: "#collections" },
    secondaryCta: { label: "Enquire on WhatsApp" },
    image: "/images/hero-polki-editorial.jpg",
    imageAlt:
      "Handcrafted 22K antique gold and uncut polki diamond bridal choker resting on dark obsidian stone",
  },
  trustStrip: [
    {
      id: "bis-huid",
      icon: "shield",
      title: "BIS 916 HUID Hallmarked",
      detail: "6-digit laser-etched purity verification on every gold piece",
    },
    {
      id: "igi-certified",
      icon: "gem",
      title: "IGI & SGL Certified Diamonds",
      detail: "Laser-inscribed EF-VVS solitaires & graded syndicate polki",
    },
    {
      id: "gold-buyback",
      icon: "refresh",
      title: "100% Gold Value Exchange",
      detail: "Prevailing bullion-rate upgrades with zero purity deduction",
    },
    {
      id: "vault-delivery",
      icon: "lock",
      title: "Insured Vault Delivery",
      detail: "Armoured pan-India transit with full replacement cover",
    },
  ],
  collections: {
    eyebrow: "Curated Archive",
    heading: "The 2026 Collection",
    subcopy:
      "Every ornament carries a verifiable 6-digit HUID hallmark and a complete net-gold, gemstone, and making breakup before you reserve.",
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
          "Flat-cut syndicate polki diamonds set in 24K kundan foil over hand-enamelled meenakari reverse work, finished with braided zari dori.",
        image: "/images/hero-polki-editorial.jpg",
        imageAlt:
          "Noorani Syndicate Polki Choker in 22K antique gold on dark obsidian slate",
        featured: true,
      },
      {
        id: "rajwada-haar",
        sku: "TR-PLK-118",
        name: "Rajwada Garnet & Polki Rani Haar",
        category: "Bridal Polki",
        purity: "22K Gold · Burma Ruby Drops",
        weightGrams: "88.50 g gross",
        priceInr: "₹8,40,000",
        makingNote: "Customisable length (24\" – 28\")",
        description:
          "Graduated heirloom rani haar punctuated with pigeon-blood cabochon garnet drops and rose-cut polki florets.",
        image: "/images/collection-bridal-haar.jpg",
        imageAlt:
          "Rajwada 22K gold and uncut polki rani haar necklace with deep ruby accents",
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
          "Kiln-fired Jaipur crimson enamel meets brushed 22K gold lattice links designed to sit flush against raw silk collars.",
        image: "/images/collection-meenakari-choker.jpg",
        imageAlt:
          "Jaipur 22K gold meenakari collar necklace with deep enamel and polki accents",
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
        makingNote: "Includes detachable kaan-chains",
        description:
          "Hand-granulated bell domes rimmed with natural freshwater seed pearls and balanced post placement for all-evening comfort.",
        image: "/images/hero-inset-jhumka.jpg",
        imageAlt:
          "22K gold kundan jhumka earrings with seed pearl drops on charcoal silk",
      },
    ],
  },
  process: {
    eyebrow: "Bespoke Commissioning",
    heading: "From Sketch to Vault",
    subcopy:
      "Each bespoke bridal set or heirloom redesign passes through four disciplined atelier stages over three to five weeks.",
    steps: [
      {
        step: "01",
        title: "Private Sketching",
        description:
          "Meet our design director in Kala Ghoda or via video to review bridal textiles, neckline proportions, and gouache illustrations.",
        highlight: "1:1 Scale Proportion Study",
      },
      {
        step: "02",
        title: "Gemstone Selection",
        description:
          "Inspect loose syndicate polki parcels, Burma cabochons, and IGI-graded solitaires under natural daylight and loupe magnification.",
        highlight: "Transparent Stone Weight",
      },
      {
        step: "03",
        title: "Jadau & Setting",
        description:
          "Master Jaipur and Zaveri Bazaar karigars burnish 24K pure kundan foil around each stone without synthetic glue or resin.",
        highlight: "42+ Hours Per Medallion",
      },
      {
        step: "04",
        title: "Hallmarked Handover",
        description:
          "Your ornament undergoes BIS 916 HUID laser stamping, full invoice weight verification, and insured handover in our velvet travel case.",
        highlight: "BIS Care App Verifiable",
      },
    ],
  },
  lookbook: {
    eyebrow: "Editorial Lookbook",
    heading: "Nocturne & Heritage",
    subcopy:
      "Styled against handloom silks, fluted basalt, and warm evening light for the modern Indian wardrobe. Select any plate to inspect in full screen.",
    spreads: [
      {
        id: "chapter-nocturne",
        chapterTitle: "Chapter I",
        title: "Layered Gold & Solitaire Mangalsutra",
        subtitle: "Contemporary heirloom layering for reception & cocktail evenings",
        editorialNote:
          "Designed to move seamlessly from daytime boardrooms to candlelit sangeet nights. Pairing a sculpted 22K herringbone link with a micro-beaded solitaire mangalsutra creates quiet presence without weight.",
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
        chapterTitle: "Chapter II",
        title: "Inside the Karigar Bench",
        subtitle: "Forty-two hours of hand-setting per polki medallion",
        editorialNote:
          "Every Tarasha uncut diamond is hand-mapped to wax moulds before 24K pure kundan foil is burnished around the bezel—locking warm light underneath each flat facet.",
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
      {
        id: "chapter-chandni",
        chapterTitle: "Chapter III",
        title: "Pearl-Drop Heritage Earcraft",
        subtitle: "Balanced bell geometry with detachable kaan-chains",
        editorialNote:
          "Hand-granulated 22K domes fringed with freshwater seed pearls, engineered with elevated weight-distributing posts for long ceremonial hours.",
        image: "/images/hero-inset-jhumka.jpg",
        imageAlt:
          "22K gold kundan jhumka earrings with seed pearl drops on charcoal silk",
        orientation: "portrait",
        featuredPieces: [
          {
            sku: "TR-GLD-219",
            name: "Chandni Pearl-Drop Jhumka",
            spec: "26.40 g · 22K BIS 916",
            priceInr: "₹2,18,000",
          },
        ],
      },
    ],
  },
  testimonials: {
    eyebrow: "Patron Notes",
    heading: "Worn Across Generations",
    subcopy:
      "Reflections from brides, collectors, and families who commissioned their milestones at our Kala Ghoda salon.",
    items: [
      {
        id: "t-ananya",
        quote:
          "Tarasha redesigned my grandmother's heavy 22K bangles into a reversible polki choker for my Udaipur wedding—with every gram of gold accounted for on the final BIS invoice.",
        clientName: "Ananya Deshmukh",
        city: "Mumbai",
        commissionedPiece: "Custom Noorani Polki Trousseau",
      },
      {
        id: "t-meera",
        quote:
          "Having the 45-day gold rate lock saved us significantly ahead of Dhanteras, and the video call trial from Bengaluru matched the exact emerald-cut proportions I wanted.",
        clientName: "Meera Subramanian",
        city: "Bengaluru",
        commissionedPiece: "Aanya Solitaire & Temple Kadas",
      },
      {
        id: "t-kavita",
        quote:
          "Rarely do you find a house where the karigar explains kundan foil weights openly. My daughter's rani haar arrived in insured vault packaging a week ahead of schedule.",
        clientName: "Kavita Singhania",
        city: "New Delhi",
        commissionedPiece: "Rajwada Garnet Rani Haar",
      },
      {
        id: "t-devanshi",
        quote:
          "I wear the Tara solitaire mangalsutra almost daily—minimal enough for client meetings, yet unmistakable beside a Kanjeevaram silk saree.",
        clientName: "Devanshi Patel",
        city: "Ahmedabad",
        commissionedPiece: "Tara Solitaire Mangalsutra & Chain",
      },
    ],
  },
  pricingAndOffers: {
    eyebrow: "Commissioning & Festive Privileges",
    heading: "Seasonal Offers & Tiers",
    subcopy:
      "Switch between Bridal Trousseau commissioning and Everyday Fine gold privileges. Select any tier to prefill your salon consultation.",
    tabs: [
      { id: "bridal", label: "Bridal Trousseau" },
      { id: "everyday", label: "Everyday Fine" },
    ],
    items: [
      {
        id: "bridal-polki-waiver",
        name: "Bridal Polki Trousseau Privilege",
        category: "bridal",
        badge: "Festive Privilege",
        priceOrBenefit: "25% Off Making",
        priceNote: "On bridal bookings above ₹3,50,000",
        summary:
          "Hand-set Bikaneri uncut polki chokers, rani haars, and matching chandbalis tailored to your bridal lehenga palette.",
        inclusions: [
          "25% waiver on artisanal Jadau making charges",
          "Complimentary custom dori & tassel shade matching",
          "Gouache sketch approval & private styling trial",
          "Insured pan-India vault delivery",
        ],
        ctaLabel: "Reserve Bridal Privilege",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I would like to reserve the Bridal Polki Trousseau Privilege (25% off making on bookings above ₹3,50,000).",
        highlighted: true,
      },
      {
        id: "bridal-bespoke-suite",
        name: "Full Heritage Bridal Suite",
        category: "bridal",
        priceOrBenefit: "From ₹7,50,000",
        priceNote: "Multi-piece ceremonial commissioning",
        summary:
          "Complete heirloom ensemble pairing a polki choker, graduated haar, Nakshi temple kadas, and bridal nath.",
        inclusions: [
          "Dedicated senior karigar bench (4–5 weeks)",
          "100% old gold exchange with zero melting loss",
          "45-Day Gold Rate Protection included",
          "Lifetime ultrasonic spa & clasp maintenance",
        ],
        ctaLabel: "Book Suite Consultation",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I would like to discuss commissioning a Full Heritage Bridal Suite (starting ₹7,50,000).",
      },
      {
        id: "bridal-rate-lock",
        name: "45-Day Gold Rate Protection Plan",
        category: "bridal",
        priceOrBenefit: "20% Advance",
        priceNote: "Lower of booking or delivery rate",
        summary:
          "Shield your wedding or Akshaya Tritiya budget from bullion fluctuations with zero exchange penalty within 14 days.",
        inclusions: [
          "Lock today's 22K IBJA-linked bullion rate",
          "Automatically pay lower rate if gold dips",
          "Valid across ready archive & bespoke pieces",
          "Full weight-and-stone transparency sheet",
        ],
        ctaLabel: "Lock Your Gold Rate",
        whatsappPrompt:
          "Namaste Tarasha Atelier, please share details to activate the 45-Day Gold Rate Protection Plan with 20% advance.",
      },
      {
        id: "everyday-zero-making",
        name: "Zero Making on 22K Essentials",
        category: "everyday",
        badge: "Akshaya Tritiya Offer",
        priceOrBenefit: "0% Making Fee",
        priceNote: "On select 22K chains & mangalsutras up to 25 g",
        summary:
          "Lightweight 22K BIS 916 HUID herringbone chains, modern mangalsutras, and stackable kadas crafted for daily wear.",
        inclusions: [
          "100% waiver on making charges up to 25 g",
          "BIS 916 HUID laser-etched hallmark",
          "Same-day dispatch from Kala Ghoda vault",
          "14-day complimentary size adjustment",
        ],
        ctaLabel: "Claim Zero Making",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I would like to claim the Zero Making Fee offer on select 22K chains & mangalsutras.",
        highlighted: true,
      },
      {
        id: "everyday-solitaire-commission",
        name: "Architectural Solitaire Commissioning",
        category: "everyday",
        priceOrBenefit: "From ₹92,000",
        priceNote: "18K Gold · EF-VVS IGI Certified",
        summary:
          "Low-profile emerald, oval, or radiant-cut diamond rings and solitaire mangalsutras engineered for effortless comfort.",
        inclusions: [
          "Choice of natural or IGI lab-grown diamonds",
          "CAD proportion render before casting",
          "Laser-inscribed girdle certificate included",
          "Complimentary annual prong inspection",
        ],
        ctaLabel: "Commission Solitaire",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I would like to commission an Architectural Solitaire piece (starting ₹92,000).",
      },
      {
        id: "everyday-heirloom-restyle",
        name: "Old Gold & Heirloom Restyling",
        category: "everyday",
        priceOrBenefit: "100% Gold Value",
        priceNote: "Zero purity deduction on 22K exchange",
        summary:
          "Transform unworn family gold ornaments into contemporary matte kadas, reversible collars, or modern chains.",
        inclusions: [
          "In-front-of-you XRF karatmeter purity test",
          "Zero wastage deduction on hallmarked 22K",
          "3 bespoke redesign sketches included",
          "Ready in 21 days with fresh HUID hallmark",
        ],
        ctaLabel: "Book Purity Appraisal",
        whatsappPrompt:
          "Namaste Tarasha Atelier, I would like to book an Old Gold & Heirloom Restyling appraisal at your salon.",
      },
    ],
  },
  faq: {
    eyebrow: "Questions & Assurances",
    heading: "Before You Commission",
    subcopy:
      "Clear answers on BIS 916 HUID verification, custom sizing, old gold exchange, and insured pan-India delivery.",
    items: [
      {
        id: "faq-huid",
        question: "How can I verify the BIS 916 HUID hallmark on my ornament?",
        answer:
          "Every 22K and 18K gold ornament crafted at Tarasha Atelier carries a unique 6-character alphanumeric HUID stamped by a BIS-recognised assaying centre. You can enter that code directly in the official BIS Care mobile app before completing payment to confirm purity, jeweller registration, and article type.",
      },
      {
        id: "faq-polki-billing",
        question: "Are polki diamonds and gold billed separately?",
        answer:
          "Yes. Our invoices always itemise gross ornament weight, stone weight, net 22K gold weight, polki/gemstone valuation, and making charges separately—so you never pay gold rates for uncut stones or kundan wax.",
      },
      {
        id: "faq-sizing",
        question: "How do custom bangle sizes and ring fits work for outstation orders?",
        answer:
          "For Nakshi kadas (sizes 2.2 to 2.8) and solitaire rings, our concierge ships a complimentary brass ring & bangle sizer or guides you through a 2-minute diameter check over WhatsApp video. Every everyday-fine piece also includes one complimentary resize within 14 days of delivery.",
      },
      {
        id: "faq-delivery",
        question: "Is shipping insured across India and for NRI clients?",
        answer:
          "All domestic dispatches travel via Sequel or BVC armoured logistics with 100% transit insurance until signed handover with OTP verification. For NRI clients, we coordinate insured international courier options or hold pieces safely in our Mumbai vault until your India visit.",
      },
      {
        id: "faq-rate-lock",
        question: "How does the 45-Day Gold Rate Protection Plan work?",
        answer:
          "By placing a 20% booking advance, you lock the prevailing 22K gold rate on the day of reservation. If gold rises before delivery, you pay the locked booking rate; if gold drops on the day of final billing, you automatically receive the lower prevailing rate.",
      },
    ],
  },
  booking: {
    formats: ["Kala Ghoda Salon", "Video Call Trial"],
    submitLabel: "Request Private Viewing",
    successTitle: "Viewing Request Prepared",
    successDescription:
      "Your appointment summary is ready. Complete your confirmation on WhatsApp for instant slot allocation.",
  },
  footer: {
    story:
      "Founded in 1998 in Mumbai's Kala Ghoda art precinct, Tarasha Atelier unites third-generation Jaipur Jadau craft with architectural restraint and full-disclosure bullion billing.",
    copyrightText:
      "© 2026 Tarasha Atelier Fine Jewels Pvt. Ltd. All rights reserved.",
    hallmarkDisclaimer:
      "Sample prices shown in INR reflect prevailing bullion and making estimates and exclude 3% GST.",
    quickLinks: [
      { label: "Collections", href: "#collections" },
      { label: "Bespoke Craft", href: "#process" },
      { label: "Lookbook", href: "#lookbook" },
      { label: "Festive Privileges", href: "#offers" },
      { label: "Kala Ghoda Salon", href: "#showroom" },
    ],
  },
};
