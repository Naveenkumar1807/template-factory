export type PropertyCategory =
  | "All"
  | "Sea-View Residences"
  | "Penthouses"
  | "Alibaug Villas"
  | "BKC Commercial";

export type PropertyConfigType =
  | "All"
  | "2 BHK"
  | "3 BHK"
  | "4 BHK+"
  | "Villa / Plot"
  | "Grade-A Floor";

export interface PropertyListing {
  id: string;
  mandateCode: string;
  title: string;
  category: Exclude<PropertyCategory, "All">;
  configuration: Exclude<PropertyConfigType, "All">;
  locality: string;
  microMarketId: string;
  /** Price in INR Lakhs (e.g. 1125 = ₹11.25 Cr, 485 = ₹4.85 Cr) */
  priceLakhs: number;
  carpetAreaSqFt: number;
  floorLabel: string;
  facing: string;
  possession: string;
  reraId: string;
  parking: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  badge?: string;
  summary: string;
  highlights: string[];
  amenities: string[];
}

export interface TrustCredential {
  label: string;
  value: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  caption: string;
  image: string;
  alt: string;
  span?: "wide" | "tall" | "standard";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  mandateType: string;
  locality: string;
}

export interface AdvisoryTier {
  id: string;
  mode: "buy" | "lease";
  name: string;
  feeLabel: string;
  feeNote: string;
  idealFor: string;
  highlights: string[];
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BankRatePreset {
  label: string;
  rate: number;
}

export interface SiteConfig {
  brand: {
    name: string;
    legalName: string;
    tagline: string;
    reraId: string;
    principalName: string;
    principalTitle: string;
    studioImage: string;
    studioImageAlt: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    locale: string;
    ogImage: string;
  };
  theme: {
    defaultMode: "dark" | "light";
    dark: {
      canvas: string;
      surface: string;
      elevated: string;
      border: string;
      textPrimary: string;
      textMuted: string;
      accentPrimary: string;
    };
    light: {
      canvas: string;
      surface: string;
      elevated: string;
      border: string;
      textPrimary: string;
      textMuted: string;
      accentPrimary: string;
    };
  };
  whatsapp: {
    phoneNumber: string;
    defaultMessage: string;
    floatingLabel: string;
  };
  contact: {
    phoneDisplay: string;
    email: string;
    officeAddress: string;
    officeHours: string;
    googleMapsEmbedUrl: string;
    googleMapsLink: string;
  };
  navigation: { label: string; href: string }[];
  navCtaLabel: string;
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
  };
  trustStrip: TrustCredential[];
  properties: PropertyListing[];
  process: {
    heading: string;
    subheading: string;
    steps: ProcessStep[];
  };
  gallery: {
    heading: string;
    subheading: string;
    items: GalleryItem[];
  };
  testimonials: {
    heading: string;
    subheading: string;
    items: TestimonialItem[];
  };
  emiConfig: {
    heading: string;
    subheading: string;
    defaultPropertyLakhs: number;
    defaultDownPaymentPct: number;
    defaultInterestRate: number;
    defaultTenureYears: number;
    minPropertyLakhs: number;
    maxPropertyLakhs: number;
    stampDutyStandardPct: number;
    stampDutyWomenPct: number;
    registrationFeeInr: number;
    bankPresets: BankRatePreset[];
  };
  advisoryPricing: {
    heading: string;
    subheading: string;
    tiers: AdvisoryTier[];
  };
  faq: {
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  enquiryForm: {
    heading: string;
    subheading: string;
    localities: string[];
    budgetBrackets: string[];
    visitModes: string[];
    submitLabel: string;
  };
  footer: {
    reraDisclaimer: string;
    copyright: string;
    quickLinks: { label: string; href: string }[];
    corridorLinks: { label: string; href: string }[];
    socialLinks: { label: string; href: string }[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Vastu & Form",
    legalName: "Vastu & Form Realty Advisory LLP",
    tagline: "Coastal Residences, Penthouses & Grade-A Mandates",
    reraId: "MahaRERA Reg: A51900048210",
    principalName: "Rohan Kulkarni",
    principalTitle: "Principal Mandate Advisor",
    studioImage: "/images/worli-studio.jpg",
    studioImageAlt:
      "Private dark basalt real estate advisory lounge with architectural scale model and blueprints",
  },
  seo: {
    title: "Vastu & Form Realty — Architectural Homes & Advisory in Mumbai",
    description:
      "MahaRERA-registered boutique real estate advisory in Worli & Bandra, Mumbai. Explore title-audited sea-view residences, penthouses, Alibaug villas, and model home loan EMIs in INR.",
    keywords: [
      "Mumbai luxury real estate",
      "Worli Sea Face penthouse",
      "Bandra Pali Hill duplex",
      "Alibaug villa for sale",
      "BKC commercial office space",
      "MahaRERA real estate advisor",
      "India home loan EMI calculator",
    ],
    siteUrl: "https://vastuandform.example.in",
    locale: "en_IN",
    ogImage: "/images/hero-worli-tower.jpg",
  },
  theme: {
    defaultMode: "dark",
    dark: {
      canvas: "#0A0D12",
      surface: "#11161F",
      elevated: "#18202C",
      border: "#263142",
      textPrimary: "#EDF2F7",
      textMuted: "#94A3B8",
      accentPrimary: "#E07A48",
    },
    light: {
      canvas: "#F3F5F7",
      surface: "#FFFFFF",
      elevated: "#E8ECF1",
      border: "#D0D8E2",
      textPrimary: "#0E1520",
      textMuted: "#526175",
      accentPrimary: "#C55B2B",
    },
  },
  whatsapp: {
    phoneNumber: "919820411890",
    defaultMessage:
      "Hello Rohan, I would like to schedule a private mandate briefing with Vastu & Form Realty.",
    floatingLabel: "WhatsApp Desk",
  },
  contact: {
    phoneDisplay: "+91 98204 11890",
    email: "desk@vastuandform.example.in",
    officeAddress:
      "Suite 402, Sea-Face Concrete House, Khan Abdul Gaffar Khan Road, Worli, Mumbai 400018",
    officeHours: "Tue – Sun · 10:00 AM to 7:30 PM IST (Private Viewings by Appointment)",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Worli+Sea+Face+Mumbai+400018&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=Worli+Sea+Face+Mumbai+400018",
  },
  navigation: [
    { label: "Mandates", href: "#mandates" },
    { label: "Process", href: "#process" },
    { label: "Gallery", href: "#gallery" },
    { label: "EMI & Fees", href: "#emi-and-fees" },
    { label: "FAQ", href: "#faq" },
  ],
  navCtaLabel: "Book Viewing",
  hero: {
    headline: "Architectural Homes Along Mumbai's Coastline.",
    subheadline:
      "Title-audited sea-view residences, Bandra garden duplexes, Alibaug basalt villas, and BKC commercial floors curated with verified MahaRERA carpet metrics.",
    primaryCta: "Explore Mandates",
    secondaryCta: "Model Home Loan EMI",
    heroImage: "/images/hero-worli-tower.jpg",
    heroImageAlt:
      "Contemporary smoked-concrete coastal residential tower in Worli overlooking the Arabian Sea at dusk",
  },
  trustStrip: [
    {
      label: "Regulatory Credential",
      value: "MahaRERA A51900048210",
    },
    {
      label: "Closed Mandate Volume",
      value: "₹1,420+ Cr Advised",
    },
    {
      label: "Core Micro-Markets",
      value: "Worli · Bandra · Malabar Hill · Alibaug · BKC",
    },
    {
      label: "Title Assurance",
      value: "100% Solicitor-Audited Inventory",
    },
  ],
  properties: [
    {
      id: "worli-basalt-penthouse",
      mandateCode: "VF-WRL-01",
      title: "The Basalt Penthouse at Sea Face",
      category: "Penthouses",
      configuration: "4 BHK+",
      locality: "Worli Sea Face",
      microMarketId: "worli",
      priceLakhs: 2450,
      carpetAreaSqFt: 4280,
      floorLabel: "42nd & 43rd Sky Duplex",
      facing: "West · Unobstructed Arabian Sea",
      possession: "Ready · OC Received",
      reraId: "P51900028411",
      parking: "4 Covered EV Bays",
      image: "/images/penthouse-seaface.jpg",
      imageAlt:
        "Double-height sea-facing penthouse living room in Worli with board-formed concrete ceiling and copper pendants",
      featured: true,
      badge: "Flagship Mandate",
      summary:
        "Double-height cantilevered residence featuring a 22-foot living volume, private wrap-around salt-resistant deck, and direct private elevator foyer.",
      highlights: [
        "100% clear freehold society share transfer",
        "Acoustic double-glazed Schuco black-steel facade",
        "Separate staff quarters & service lift core",
      ],
      amenities: [
        "25m Heated Lap Pool",
        "Private Wine & Cigar Vault",
        "Chauffeur Waiting Lounge",
        "4x 22kW EV Chargers",
      ],
    },
    {
      id: "worli-tidewater-tower",
      mandateCode: "VF-WRL-02",
      title: "Tidewater Cantilever Residence",
      category: "Sea-View Residences",
      configuration: "4 BHK+",
      locality: "Worli Sea Face",
      microMarketId: "worli",
      priceLakhs: 1680,
      carpetAreaSqFt: 3150,
      floorLabel: "29th Full-Floor Plate",
      facing: "West · Bandra-Worli Sea Link",
      possession: "Dec 2026",
      reraId: "P51900031904",
      parking: "3 Covered Bays",
      image: "/images/hero-worli-tower.jpg",
      imageAlt:
        "Smoked-concrete coastal residential tower in Worli overlooking the Arabian Sea at twilight",
      badge: "Single-Residence Floor",
      summary:
        "One residence per floor in a 38-storey boutique concrete tower directly facing the Coastal Road promenade.",
      highlights: [
        "12.5 ft clear floor-to-slab ceiling height",
        "270-degree cross ventilation from sea to racecourse",
        "Escrow-protected MahaRERA tranche milestones",
      ],
      amenities: [
        "Sea-Facing Residents Library",
        "Squash & Reformer Studio",
        "24/7 Concierge Desk",
      ],
    },
    {
      id: "bandra-canopy-duplex",
      mandateCode: "VF-BND-03",
      title: "Canopy House Garden Duplex",
      category: "Sea-View Residences",
      configuration: "3 BHK",
      locality: "Pali Hill, Bandra",
      microMarketId: "bandra",
      priceLakhs: 1125,
      carpetAreaSqFt: 2180,
      floorLabel: "Ground + 1st Private Courtyard",
      facing: "East · Vastu Compliant",
      possession: "Ready to Move",
      reraId: "P51800041209",
      parking: "2 Covered Bays",
      image: "/images/bandra-duplex.jpg",
      imageAlt:
        "Boutique basalt and teak louver garden duplex in Pali Hill Bandra surrounded by rain trees at dusk",
      badge: "Vastu Aligned",
      summary:
        "Tucked inside a quiet cul-de-sac off Pali Hill with an exclusive 640 sq.ft planted courtyard and Burma teak shading louvers.",
      highlights: [
        "Boutique 9-family standalone building",
        "East-facing main entrance per Vastu principles",
        "Zero redevelopment noise in immediate lane",
      ],
      amenities: [
        "Private 640 sq.ft Garden Deck",
        "Automated Louver Shading",
        "DG Backup for Full Load",
      ],
    },
    {
      id: "alibaug-basalt-villa",
      mandateCode: "VF-ALB-04",
      title: "Laterite & Basalt Courtyard Villa",
      category: "Alibaug Villas",
      configuration: "Villa / Plot",
      locality: "Mandwa – Alibaug",
      microMarketId: "alibaug",
      priceLakhs: 790,
      carpetAreaSqFt: 4850,
      floorLabel: "Single-Storey Pavilion · 14,500 sq.ft NA Plot",
      facing: "North-East · 12 mins to Mandwa Jetty",
      possession: "Ready · OC Received",
      reraId: "P52000039812",
      parking: "4 Private Driveway Bays",
      image: "/images/alibaug-villa.jpg",
      imageAlt:
        "Modernist tropical courtyard villa in Alibaug with basalt infinity plunge pool and warm twilight lighting",
      badge: "Freehold NA",
      summary:
        "4-suite coastal pavilion crafted in local Konkan basalt and exposed concrete around a 40-foot lap pool and coconut orchard.",
      highlights: [
        "7/12 extract & Non-Agricultural (NA) conversion complete",
        "Solar micro-grid + rainwater harvesting borewell",
        "Managed estate security & housekeeping option",
      ],
      amenities: [
        "40ft Basalt Plunge Pool",
        "Outdoor Shaded Pavilion",
        "Staff Cottage & Store",
      ],
    },
    {
      id: "bkc-executive-floor",
      mandateCode: "VF-BKC-05",
      title: "G-Block Executive Concrete Floor",
      category: "BKC Commercial",
      configuration: "Grade-A Floor",
      locality: "Bandra-Kurla Complex",
      microMarketId: "bkc",
      priceLakhs: 1420,
      carpetAreaSqFt: 3600,
      floorLabel: "11th Floor Wing A · Warm Shell",
      facing: "North · Mithi Park Frontage",
      possession: "Q2 2027",
      reraId: "P51800052017",
      parking: "6 Reserved Basement Bays",
      image: "/images/bkc-commercial.jpg",
      imageAlt:
        "Grade-A commercial executive atrium in BKC Mumbai with dark anodized mullions and copper ceiling lighting",
      badge: "6.4% Projected Yield",
      summary:
        "Column-free corporate strata plate designed for family offices, boutique investment funds, or architecture headquarters.",
      highlights: [
        "LEED Platinum pre-certified curtain wall",
        "5-minute walk to BKC Aqua Line Metro station",
        "High-speed destination-control elevator bank",
      ],
      amenities: [
        "Boardroom Terrace Access",
        "Biometric Turnstile Lobby",
        "100% Redundant DG Power",
      ],
    },
    {
      id: "malabar-harbour-suite",
      mandateCode: "VF-MLB-06",
      title: "Hanging Gardens Harbour Residence",
      category: "Sea-View Residences",
      configuration: "2 BHK",
      locality: "Malabar Hill",
      microMarketId: "worli",
      priceLakhs: 485,
      carpetAreaSqFt: 1190,
      floorLabel: "14th Corner Residence",
      facing: "South-East · Back Bay & Queen's Necklace",
      possession: "Ready Resale · Clear Title",
      reraId: "A51900048210",
      parking: "1 Stilt Bay",
      image: "/images/malabar-residence.jpg",
      imageAlt:
        "Contemporary sea-facing apartment dining room in Malabar Hill overlooking city lights at night",
      summary:
        "Thoughtfully renovated corner pied-à-terre in a legacy South Mumbai co-operative housing society with sweeping Back Bay views.",
      highlights: [
        "No pending society litigation or major capex",
        "Honed black granite kitchen & walnut joinery",
        "Ideal entry ticket for South Mumbai residency",
      ],
      amenities: [
        "Landscaped Society Terrace",
        "24/7 Gated Security",
        "Guest Parking Allocation",
      ],
    },
  ],
  process: {
    heading: "Advisory Process, Built Like a Diligence Ledger",
    subheading:
      "Every acquisition follows four disciplined milestones from private brief calibration to sub-registrar key handover.",
    steps: [
      {
        step: "01",
        title: "Mandate Brief",
        description:
          "We calibrate RERA carpet targets, sun path, Vastu orientation, commute corridors, and society bylaws before screening inventory.",
        deliverable: "Bespoke Search Charter",
      },
      {
        step: "02",
        title: "Off-Market Shortlist",
        description:
          "Access discreet developer allocations and unlisted South Mumbai or Alibaug mandates vetted against recent transaction registries.",
        deliverable: "3–4 Curated Floorplates",
      },
      {
        step: "03",
        title: "Title & RERA Diligence",
        description:
          "Independent solicitor review of OC/CC certificates, 7/12 extracts, society share records, and MahaRERA escrow milestones.",
        deliverable: "7-Day Legal Memo",
      },
      {
        step: "04",
        title: "Private Handover",
        description:
          "Pre-sanction bank coordination, stamp duty & TDS scheduling, sub-registrar execution, and architectural snag inspection.",
        deliverable: "Registered Deed & Keys",
      },
    ],
  },
  gallery: {
    heading: "Architectural Light, Basalt & Horizon Studies",
    subheading:
      "Inspect materials, proportions, and twilight sightlines across our represented residences and Worli advisory lounge.",
    items: [
      {
        id: "gal-worli-tower",
        title: "Worli Sea-Face Elevation",
        location: "Worli, South Mumbai",
        caption: "Board-formed smoked concrete tower overlooking the Arabian Sea and Coastal Road promenade.",
        image: "/images/hero-worli-tower.jpg",
        alt: "Contemporary smoked-concrete coastal residential tower in Worli overlooking the Arabian Sea at dusk",
        span: "wide",
      },
      {
        id: "gal-penthouse",
        title: "Double-Height Basalt Living",
        location: "Worli Sky Duplex",
        caption: "22-foot clear ceiling height with acoustic black-steel glazing and warm anodized copper pendants.",
        image: "/images/penthouse-seaface.jpg",
        alt: "Double-height sea-facing penthouse living room in Worli with board-formed concrete ceiling and copper pendants",
        span: "standard",
      },
      {
        id: "gal-bandra",
        title: "Pali Hill Courtyard Facade",
        location: "Pali Hill, Bandra West",
        caption: "Burma teak louver shading tucked beneath mature rain trees in a 9-residence enclave.",
        image: "/images/bandra-duplex.jpg",
        alt: "Boutique basalt and teak louver garden duplex in Pali Hill Bandra surrounded by rain trees at dusk",
        span: "standard",
      },
      {
        id: "gal-alibaug",
        title: "Konkan Basalt Pavilion",
        location: "Mandwa – Alibaug",
        caption: "Single-storey courtyard villa framing a 40-foot basalt lap pool 12 minutes from Mandwa Jetty.",
        image: "/images/alibaug-villa.jpg",
        alt: "Modernist tropical courtyard villa in Alibaug with basalt infinity plunge pool and warm twilight lighting",
        span: "wide",
      },
      {
        id: "gal-bkc",
        title: "G-Block Executive Atrium",
        location: "Bandra-Kurla Complex",
        caption: "LEED-Platinum commercial floorplate with anodized mullions and copper architectural baffles.",
        image: "/images/bkc-commercial.jpg",
        alt: "Grade-A commercial executive atrium in BKC Mumbai with dark anodized mullions and copper ceiling lighting",
        span: "standard",
      },
      {
        id: "gal-malabar",
        title: "Back Bay Dining Horizon",
        location: "Malabar Hill, Mumbai",
        caption: "Corner legacy residence oriented toward Queen's Necklace harbour lights and evening sea breeze.",
        image: "/images/malabar-residence.jpg",
        alt: "Contemporary sea-facing apartment dining room in Malabar Hill overlooking city lights at night",
        span: "standard",
      },
      {
        id: "gal-studio",
        title: "Worli Advisory Studio",
        location: "Khan Abdul Gaffar Khan Road",
        caption: "Private blueprint & scale-model briefing lounge where clients review title memos and floorplans.",
        image: "/images/worli-studio.jpg",
        alt: "Private dark basalt real estate advisory lounge with architectural building model and floorplans",
        span: "wide",
      },
    ],
  },
  testimonials: {
    heading: "Private Client Endorsements",
    subheading:
      "Discreet representation for founders, family offices, and returning NRI buyers across Mumbai and Alibaug.",
    items: [
      {
        id: "test-1",
        quote:
          "Rohan’s diligence desk caught a society parking allocation discrepancy before we signed the MOU in Worli. We closed an off-market sea-facing duplex six weeks later with zero surprises.",
        clientName: "Vikramaditya & Meera Rao",
        clientRole: "Managing Partner, Private Credit Fund",
        mandateType: "4 BHK Sky Duplex Acquisition",
        locality: "Worli Sea Face",
      },
      {
        id: "test-2",
        quote:
          "Buying in Alibaug from Singapore felt opaque until Vastu & Form laid out the 7/12 extracts, NA conversion order, and Ro-Ro access timelines in a single clean dossier.",
        clientName: "Siddharth Narang",
        clientRole: "NRI Investor & Technology Founder",
        mandateType: "Freehold NA Courtyard Villa",
        locality: "Mandwa – Alibaug",
      },
      {
        id: "test-3",
        quote:
          "Their carpet-area benchmarking across Pali Hill saved us nearly ₹1.8 Cr in effective price per square foot. The entire HDFC private wealth sanction was closed before registration.",
        clientName: "Dr. Kavita & Arjun Deshpande",
        clientRole: "Surgical Specialist & Industrialist",
        mandateType: "Vastu Garden Duplex",
        locality: "Pali Hill, Bandra",
      },
      {
        id: "test-4",
        quote:
          "We mandated them for a 3,600 sq.ft strata floor in BKC for our family office. Every acoustic, power redundancy, and Metro Aqua Line access detail was verified on site.",
        clientName: "Nikhil Singhania",
        clientRole: "Director, Singhania Family Office",
        mandateType: "Grade-A Commercial Floor",
        locality: "Bandra-Kurla Complex",
      },
    ],
  },
  emiConfig: {
    heading: "Home Loan & Stamp Duty Desk",
    subheading:
      "Model your monthly EMI in INR, test bank rate brackets, and estimate Maharashtra stamp duty before scheduling a viewing.",
    defaultPropertyLakhs: 1125,
    defaultDownPaymentPct: 20,
    defaultInterestRate: 8.65,
    defaultTenureYears: 20,
    minPropertyLakhs: 100,
    maxPropertyLakhs: 3500,
    stampDutyStandardPct: 6,
    stampDutyWomenPct: 5,
    registrationFeeInr: 30000,
    bankPresets: [
      { label: "SBI MaxGain · 8.50%", rate: 8.5 },
      { label: "HDFC Prime · 8.65%", rate: 8.65 },
      { label: "ICICI Privilege · 8.75%", rate: 8.75 },
      { label: "Axis NRI Desk · 8.95%", rate: 8.95 },
    ],
  },
  advisoryPricing: {
    heading: "Transparent Mandate & Brokerage Structures",
    subheading:
      "Clear fee schedules with zero hidden developer kickbacks. Switch between acquisition and leasing mandates to prefill your brief.",
    tiers: [
      {
        id: "buy-private",
        mode: "buy",
        name: "Private Acquisition Mandate",
        feeLabel: "1.0% on Execution",
        feeNote: "Standard residential resale & developer direct mandates above ₹4 Cr.",
        idealFor: "Mumbai End-Users & Upgraders",
        highlights: [
          "RERA carpet-area & registry price benchmarking",
          "Curated chauffeured viewings across 3–4 homes",
          "Solicitor title check & society NOC closure",
          "SBI / HDFC / ICICI home loan desk coordination",
        ],
        featured: true,
      },
      {
        id: "buy-nri",
        mode: "buy",
        name: "NRI & Family Office Desk",
        feeLabel: "1.25% Turnkey",
        feeNote: "Full remote representation from live walkthroughs to POA registration.",
        idealFor: "Overseas Indians & Multi-Asset Offices",
        highlights: [
          "Live 4K video walkthroughs & sun-path audits",
          "FEMA, NRE/NRO & 1% / 20% TDS compliance desk",
          "Power of Attorney & sub-registrar scheduling",
          "Architectural snag audit prior to key handover",
        ],
      },
      {
        id: "buy-offmarket",
        mode: "buy",
        name: "Off-Market Trophy Search",
        feeLabel: "₹2.5 L Retainer",
        feeNote: "100% credited toward final advisory fee upon successful deed execution.",
        idealFor: "Penthouses, Full Floors & Alibaug Estates",
        highlights: [
          "Direct outreach to unlisted Worli & Malabar Hill owners",
          "7/12 & NA conversion verification in Mandwa–Alibaug",
          "Confidential NDA-protected viewings",
          "Dedicated 90-day principal advisor mandate",
        ],
      },
      {
        id: "lease-executive",
        mode: "lease",
        name: "Executive Residential Lease",
        feeLabel: "1 Month Rent",
        feeNote: "Payable once upon registered Leave & License execution.",
        idealFor: "CXO Relocations & Diplomatic Tenancies",
        highlights: [
          "Society interview prep & corporate lease vetting",
          "Lock-in, escalation & deposit protection clauses",
          "Furniture inventory & handover condition report",
          "E-registration at your residence or office",
        ],
        featured: true,
      },
      {
        id: "lease-bkc",
        mode: "lease",
        name: "BKC & Commercial Strata Lease",
        feeLabel: "1 Month Rent",
        feeNote: "Structured commercial representation for offices & funds.",
        idealFor: "Family Offices, PE Funds & Studios",
        highlights: [
          "Warm-shell fit-out rent-free period negotiation",
          "CAM charge audit & DG backup SLA verification",
          "Parking bay ratio & Metro access benchmarking",
          "Custom 3+3 or 5+5 year lock-in structuring",
        ],
      },
      {
        id: "lease-portfolio",
        mode: "lease",
        name: "Portfolio Yield Management",
        feeLabel: "Annual Retainer",
        feeNote: "Custom fee for 2+ residences or NRI-owned Mumbai assets.",
        idealFor: "Absentee Owners & Estate Trustees",
        highlights: [
          "Tenant screening & quarterly asset inspections",
          "Society AGM representation & capex tracking",
          "Annual rent escalation & renewal execution",
          "Consolidated TDS & property tax ledger",
        ],
      },
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    subheading:
      "Clear answers on MahaRERA verification, NRI repatriation rules, Maharashtra stamp duty, and private viewings.",
    items: [
      {
        id: "faq-rera",
        question: "How do you verify MahaRERA carpet area and title before recommending a home?",
        answer:
          "Every mandate undergoes a mandatory legal and technical check prior to listing. We reconcile the sanctioned plan RERA carpet area against the developer or society share certificate, verify Occupation Certificate (OC) or MahaRERA tranche status, and run an independent solicitor title search covering litigation and encumbrances.",
      },
      {
        id: "faq-nri",
        question: "Can NRIs or OCI cardholders purchase residences and Alibaug villas through your desk?",
        answer:
          "Yes. NRIs and OCI holders can freely acquire residential and commercial properties in India via NRE, NRO, or FCNR accounts under FEMA guidelines. For Alibaug villas, we exclusively shortlist properties with completed Non-Agricultural (NA) conversion and clear 7/12 extracts so OCI/NRI acquisition remains fully compliant.",
      },
      {
        id: "faq-stamp-duty",
        question: "What is the current Maharashtra stamp duty and women buyer concession?",
        answer:
          "In Mumbai (BMC jurisdiction), standard stamp duty is 6% (including 1% Metro cess) plus a ₹30,000 registration fee for properties above ₹30 Lakh. Sole women buyers qualify for a 1% stamp duty rebate (5% effective rate), subject to the 15-year transfer lock-in norm—both modes are built into our EMI & Stamp Duty calculator above.",
      },
      {
        id: "faq-viewings",
        question: "How are private site tours and off-market viewings arranged?",
        answer:
          "All tours are strictly by prior appointment to protect seller and resident privacy. Once you register a viewing brief, our principal advisor shares the PDF floorplan dossier and legal summary first, then arranges a chauffeured single-mandate tour or a live 4K video walkthrough for overseas clients.",
      },
      {
        id: "faq-emi",
        question: "Do you coordinate home loan pre-sanctions with Indian banks?",
        answer:
          "Yes. We work directly with private wealth and NRI mortgage desks at SBI, HDFC, ICICI, and Axis Bank to secure conditional pre-sanctions within 5–7 working days, helping you lock property pricing with certainty before MOU execution.",
      },
    ],
  },
  enquiryForm: {
    heading: "Book a Private Site Tour or Mandate Briefing",
    subheading:
      "Share your preferred micro-market and timeline. Our principal advisor responds within 2 business hours with vetted floorplans.",
    localities: [
      "Worli Sea Face",
      "Pali Hill, Bandra",
      "Malabar Hill",
      "Mandwa – Alibaug",
      "Bandra-Kurla Complex (BKC)",
    ],
    budgetBrackets: [
      "₹3 Cr – ₹6 Cr",
      "₹6 Cr – ₹12 Cr",
      "₹12 Cr – ₹20 Cr",
      "₹20 Cr+",
    ],
    visitModes: [
      "Chauffeured In-Person Tour",
      "Live Video Walkthrough",
      "Studio Blueprint Briefing (Worli)",
    ],
    submitLabel: "Register Private Enquiry",
  },
  footer: {
    reraDisclaimer:
      "Vastu & Form Realty Advisory LLP is registered under MahaRERA (Reg. No. A51900048210). Carpet area figures, sample pricing, and indicative bank rates are for architectural & financial planning purposes and subject to final developer/seller documentation.",
    copyright: "© 2026 Vastu & Form Realty Advisory LLP. All rights reserved.",
    quickLinks: [
      { label: "Mandates", href: "#mandates" },
      { label: "Advisory Process", href: "#process" },
      { label: "Architecture Gallery", href: "#gallery" },
      { label: "EMI & Fee Desk", href: "#emi-and-fees" },
      { label: "FAQ", href: "#faq" },
    ],
    corridorLinks: [
      { label: "Worli Sea Face Penthouses", href: "#mandates" },
      { label: "Pali Hill Garden Duplexes", href: "#mandates" },
      { label: "Mandwa – Alibaug Villas", href: "#mandates" },
      { label: "BKC Grade-A Floors", href: "#mandates" },
    ],
    socialLinks: [
      { label: "WhatsApp Concierge", href: "https://wa.me/919820411890" },
      { label: "Google Maps Studio", href: "https://www.google.com/maps/search/?api=1&query=Worli+Sea+Face+Mumbai+400018" },
      { label: "Email Advisory Desk", href: "mailto:desk@vastuandform.example.in" },
    ],
  },
};
