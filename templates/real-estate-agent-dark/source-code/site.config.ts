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

export interface MicroMarket {
  id: string;
  name: string;
  corridor: string;
  avgRatePerSqFt: number;
  yoyGrowth: string;
  rentalYield: string;
  connectivity: string;
  summary: string;
  filterCategory: PropertyCategory;
}

export interface BankRatePreset {
  label: string;
  rate: number;
}

export interface CovenantStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    legalName: string;
    monogram: string;
    tagline: string;
    reraId: string;
    principalName: string;
    principalTitle: string;
    principalBio: string;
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
      accentSecondary: string;
    };
    light: {
      canvas: string;
      surface: string;
      elevated: string;
      border: string;
      textPrimary: string;
      textMuted: string;
      accentPrimary: string;
      accentSecondary: string;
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
  hero: {
    coordinateLine: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    featuredMandateId: string;
    deskLabel: string;
    deskNote: string;
  };
  microMarkets: MicroMarket[];
  properties: PropertyListing[];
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
  covenantSteps: CovenantStep[];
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
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Vastu & Form",
    legalName: "Vastu & Form Realty Advisory LLP",
    monogram: "V&F",
    tagline: "Coastal Residences, Penthouses & Grade-A Mandates",
    reraId: "MahaRERA Reg: A51900048210",
    principalName: "Rohan Kulkarni",
    principalTitle: "Principal Mandate Advisor",
    principalBio:
      "14 years advising family offices, NRIs, and founders across Worli, Bandra, Malabar Hill, and Mandwa–Alibaug.",
    studioImage: "/images/worli-studio.jpg",
    studioImageAlt:
      "Private dark basalt real estate advisory lounge with architectural building model and floorplans",
  },
  seo: {
    title: "Vastu & Form Realty — Architectural Homes & Advisory in Mumbai",
    description:
      "MahaRERA-registered boutique real estate brokerage in Worli & Bandra, Mumbai. Explore vetted sea-view residences, penthouses, Alibaug villas, and calculate home loan EMIs in INR.",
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
      accentSecondary: "#5CA4A9",
    },
    light: {
      canvas: "#F3F5F7",
      surface: "#FFFFFF",
      elevated: "#E8ECF1",
      border: "#D0D8E2",
      textPrimary: "#0E1520",
      textMuted: "#526175",
      accentPrimary: "#C55B2B",
      accentSecondary: "#236B73",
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
    { label: "EMI Desk", href: "#emi-calculator" },
    { label: "Micro-Markets", href: "#micro-markets" },
    { label: "Due Diligence", href: "#covenant" },
    { label: "Enquire", href: "#enquiry" },
  ],
  hero: {
    coordinateLine: "19.0096° N · 72.8152° E · WORLI SEA FACE, MUMBAI",
    headline: "Architectural Homes Along Mumbai's Coastline.",
    subheadline:
      "Title-audited sea-view residences, Bandra garden duplexes, Alibaug basalt villas, and BKC commercial floors—curated with transparent RERA carpet metrics.",
    primaryCta: "Explore Mandates",
    secondaryCta: "Run EMI Desk",
    heroImage: "/images/hero-worli-tower.jpg",
    heroImageAlt:
      "Contemporary smoked-concrete coastal residential tower in Worli overlooking the Arabian Sea at dusk",
    featuredMandateId: "worli-basalt-penthouse",
    deskLabel: "Private Advisory Desk",
    deskNote:
      "Chauffeured site tours across South Mumbai & Bandra · Direct bank sanction desk.",
  },
  microMarkets: [
    {
      id: "worli",
      name: "Worli Sea Face",
      corridor: "Coastal Road & Sea Link",
      avgRatePerSqFt: 56400,
      yoyGrowth: "+11.4% YoY",
      rentalYield: "3.1% Gross",
      connectivity: "3 mins to Mumbai Coastal Road · 18 mins to BKC via Sea Link",
      summary:
        "Low-density oceanfront towers with unobstructed western sunset horizons and institutional OC-ready inventory.",
      filterCategory: "Penthouses",
    },
    {
      id: "bandra",
      name: "Pali Hill, Bandra",
      corridor: "Quiet Boutique Lanes",
      avgRatePerSqFt: 51800,
      yoyGrowth: "+9.8% YoY",
      rentalYield: "3.3% Gross",
      connectivity: "14 mins to BKC · 22 mins to Terminal 2 International",
      summary:
        "Redeveloped boutique residences set beneath century-old rain trees, prized for walkability and privacy.",
      filterCategory: "Sea-View Residences",
    },
    {
      id: "alibaug",
      name: "Mandwa – Alibaug",
      corridor: "Ro-Ro & Atal Setu",
      avgRatePerSqFt: 16800,
      yoyGrowth: "+16.2% YoY",
      rentalYield: "4.6% Holiday",
      connectivity: "20 mins speedboat or 55 mins Ro-Ro from Ferry Wharf · Atal Setu access",
      summary:
        "Freehold NA villa plots and laterite-concrete coastal pavilions built for year-round weekend residency.",
      filterCategory: "Alibaug Villas",
    },
    {
      id: "bkc",
      name: "Bandra-Kurla Complex",
      corridor: "G-Block Financial Core",
      avgRatePerSqFt: 39900,
      yoyGrowth: "+10.6% YoY",
      rentalYield: "6.4% Lease",
      connectivity: "Direct Metro Line 3 Aqua station · 15 mins to Domestic Airport",
      summary:
        "LEED-Platinum Grade-A strata floors tailored for family offices, private equity desks, and design practices.",
      filterCategory: "BKC Commercial",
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
  emiConfig: {
    heading: "Home Loan & Stamp Duty Desk",
    subheading:
      "Model your monthly EMI in INR, test bank rate brackets, and estimate Maharashtra stamp duty before booking a site tour.",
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
  covenantSteps: [
    {
      step: "01",
      title: "Mandate & Brief Calibration",
      description:
        "We benchmark carpet-area value, sunlight orientation, Vastu alignment, and society rules before shortlisting 3–4 homes.",
      deliverable: "Curated PDF Dossier",
    },
    {
      step: "02",
      title: "MahaRERA & Title Audit",
      description:
        "Independent solicitor check on 7/12 extracts, OC/CC status, society share certificates, and escrow compliance.",
      deliverable: "7-Day Legal Memo",
    },
    {
      step: "03",
      title: "Home Loan & Stamp Desk",
      description:
        "Pre-sanction coordination with SBI, HDFC, or ICICI private wealth desks plus accurate stamp duty and TDS scheduling.",
      deliverable: "Sanction & Tax Sheet",
    },
    {
      step: "04",
      title: "Registration & Handover",
      description:
        "End-to-end sub-registrar execution, society NOC closure, utility transfers, and snag inspection prior to key handover.",
      deliverable: "Executed Deed & Keys",
    },
  ],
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
      "Live Facetime / Video Walkthrough",
      "Studio Blueprint Briefing (Worli)",
    ],
    submitLabel: "Register Private Enquiry",
  },
  footer: {
    reraDisclaimer:
      "Vastu & Form Realty Advisory LLP is registered under MahaRERA (Reg. No. A51900048210). Carpet area figures, sample pricing, and indicative bank rates are for architectural & financial planning purposes and subject to final developer/seller documentation.",
    copyright: "© 2026 Vastu & Form Realty Advisory LLP. Built for Indian Real Estate.",
    quickLinks: [
      { label: "Property Mandates", href: "#mandates" },
      { label: "EMI Calculator", href: "#emi-calculator" },
      { label: "Micro-Markets", href: "#micro-markets" },
      { label: "Due Diligence", href: "#covenant" },
      { label: "Book Site Tour", href: "#enquiry" },
    ],
  },
};
