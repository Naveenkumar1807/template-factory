export interface ThemePalette {
  canvas: string;
  surface: string;
  card: string;
  textPrimary: string;
  textMuted: string;
  border: string;
  accentPrimary: string;
  accentSecondary: string;
  accentAmber: string;
  accentCyan: string;
}

export interface ServicePackage {
  id: string;
  code: string;
  name: string;
  tagline: string;
  duration: string;
  startingPriceInr: number;
  accent: "coral" | "cobalt" | "aqua" | "amber";
  badge: string;
  warranty: string;
  includes: string[];
}

export type VehicleCategoryId =
  | "hatchback"
  | "sedan"
  | "suv"
  | "luxury"
  | "twowheeler";

export interface VehicleCategory {
  id: VehicleCategoryId;
  label: string;
  examples: string;
}

export interface PriceListItem {
  id: string;
  category: "Wash & Coat" | "Detailing" | "Mechanical";
  service: string;
  duration: string;
  notes: string;
  pricesInr: Record<VehicleCategoryId, number>;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  vehicleLabel: string;
  packageUsed: string;
  turnaround: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  summary: string;
  metrics: { label: string; value: string }[];
}

export interface BookingSlot {
  id: string;
  time: string;
  bay: string;
  spotsLeft: number;
}

export interface ReviewItem {
  id: string;
  ownerName: string;
  vehicle: string;
  service: string;
  quote: string;
  accent: "coral" | "cobalt" | "aqua";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    city: string;
    area: string;
    gstNote: string;
  };
  theme: {
    light: ThemePalette;
    dark: ThemePalette;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
    siteUrl: string;
  };
  contact: {
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    hours: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  nav: { label: string; href: string }[];
  hero: {
    locationLine: string;
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: {
      src: string;
      alt: string;
      captionText: string;
    };
    trustPoints: string[];
  };
  marquee: {
    items: string[];
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cases: BeforeAfterCase[];
  };
  packages: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: ServicePackage[];
  };
  priceList: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: VehicleCategory[];
    rows: PriceListItem[];
  };
  booking: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pickupRadiusNote: string;
    slots: BookingSlot[];
    bayImage: {
      src: string;
      alt: string;
      caption: string;
    };
  };
  reviews: {
    eyebrow: string;
    heading: string;
    items: ReviewItem[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: FaqItem[];
  };
  footer: {
    about: string;
    copyright: string;
    paymentMethods: string[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "KromBay Auto Care",
    shortName: "KromBay",
    tagline: "Snow-Foam Wash Studio, 9H Ceramic & Multi-Brand Garage",
    city: "Bengaluru",
    area: "Indiranagar 100ft Rd",
    gstNote: "All INR rates include 18% GST — no hidden charges",
  },
  theme: {
    light: {
      canvas: "#FAF9F6",
      surface: "#F2F0EB",
      card: "#FFFFFF",
      textPrimary: "#12151C",
      textMuted: "#5B6270",
      border: "#E4E1D8",
      accentPrimary: "#F04E23",
      accentSecondary: "#1D4ED8",
      accentAmber: "#D97706",
      accentCyan: "#0EA5E9",
    },
    dark: {
      canvas: "#0B0E14",
      surface: "#131822",
      card: "#1A202E",
      textPrimary: "#F5F7FA",
      textMuted: "#9BA3B4",
      border: "#273043",
      accentPrimary: "#FF6338",
      accentSecondary: "#3B82F6",
      accentAmber: "#F59E0B",
      accentCyan: "#38BDF8",
    },
  },
  seo: {
    title: "KromBay Auto Care — Car Wash, 9H Ceramic & Multi-Brand Garage in Bengaluru",
    description:
      "RO-water snow-foam car wash, paint correction, 9H ceramic coating, and transparent auto servicing in Indiranagar, Bengaluru. Book your wash or garage bay online.",
    keywords: [
      "car wash Bengaluru",
      "auto garage Indiranagar",
      "9H ceramic coating India",
      "foam car wash price list",
      "wheel alignment Bengaluru",
      "car detailing studio",
    ],
    ogImage: "/images/hero-foam-bay.jpg",
    siteUrl: "https://krombaysample.in",
  },
  contact: {
    phoneDisplay: "+91 98450 74210",
    whatsappNumber: "919845074210",
    whatsappDefaultMessage:
      "Hi KromBay! I'd like to book a car wash or garage slot. Could you share today's availability?",
    email: "bookings@krombaysample.in",
    addressLine1: "742, 100 Feet Road, HAL 2nd Stage",
    addressLine2: "Indiranagar, Bengaluru, Karnataka 560038",
    hours: "Open daily · 7:30 AM – 9:00 PM",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=100+Feet+Road+Indiranagar+Bengaluru&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru",
  },
  nav: [
    { label: "Results", href: "#transformations" },
    { label: "Packages", href: "#packages" },
    { label: "Pricing", href: "#price-list" },
    { label: "Book a Slot", href: "#booking" },
    { label: "Location", href: "#location" },
  ],
  hero: {
    locationLine: "Indiranagar 100ft Rd, Bengaluru · Open daily 7:30 AM – 9 PM",
    headline: "Spot-free snow foam, 9H ceramic & honest car care.",
    subheadline:
      "Skip harsh borewell washes and surprise workshop bills. Drive into our Indiranagar bays for RO-filtered snow foam, swirl-free ceramic detailing, and transparent mechanical servicing.",
    primaryCta: { label: "Book a Bay Slot", href: "#booking" },
    secondaryCta: { label: "See INR Pricing", href: "#price-list" },
    image: {
      src: "/images/hero-foam-bay.jpg",
      alt: "Hatchback receiving thick snow-foam wash inside KromBay detailing bay",
      captionText: "Express Snow-Foam Wash · From ₹499 incl. GST · Ready in 45 mins",
    },
    trustPoints: [
      "RO-filtered soft water (TDS < 40)",
      "Upfront INR rate card",
      "5 km doorstep pickup & drop",
    ],
  },
  marquee: {
    items: [
      "Snow-Foam Wash ₹499",
      "9H Ceramic Coating",
      "3D Laser Wheel Alignment",
      "Monsoon Underbody Wash",
      "Dry-Steam AC Sanitization",
      "OBD-II Diagnostics",
      "RO Mineral-Free Water",
      "45-Min Express Bay",
    ],
  },
  beforeAfter: {
    eyebrow: "Real Bay Results",
    heading: "Slide across actual monsoon & highway cleanups.",
    subheading:
      "See how our decontamination wash and two-stage polish recover dull, mud-splattered paintwork under studio inspection lighting.",
    cases: [
      {
        id: "monsoon-ceramic",
        title: "Monsoon Grime & Tar to 9H Mirror Ceramic",
        vehicleLabel: "Compact SUV · Metallic Cobalt",
        packageUsed: "9H Ceramic Armour",
        turnaround: "6 Hours · Detail Bay 04",
        beforeLabel: "Before",
        afterLabel: "After",
        beforeImage: "/images/before-mud-suv.jpg",
        afterImage: "/images/after-ceramic-suv.jpg",
        summary:
          "Treated with iron-fallout gel, fine clay bar decontamination, two-stage rotary + DA machine polish, and dual-layer SiO2 ceramic coat cured under IR lamps.",
        metrics: [
          { label: "Gloss Gain", value: "+94 GU" },
          { label: "Water Bead", value: "112°" },
          { label: "Protection", value: "3 Years" },
        ],
      },
      {
        id: "foam-pitstop",
        title: "Highway Dust & Bug Splatter to Foam-Cannon Reset",
        vehicleLabel: "Sport Hatchback · Express Wash",
        packageUsed: "Express Snow-Foam",
        turnaround: "45 Mins · Wash Bay 02",
        beforeImage: "/images/before-hatch-dusty.jpg",
        afterImage: "/images/hero-foam-bay.jpg",
        beforeLabel: "Before",
        afterLabel: "After",
        summary:
          "Citrus pre-soak softened baked highway grime before thick pH-neutral snow foam, alloy barrel brushing, RO spot-free rinse, and microfibre air-drying.",
        metrics: [
          { label: "Water TDS", value: "< 40 ppm" },
          { label: "Wash Method", value: "2-Bucket" },
          { label: "Turnaround", value: "45 Mins" },
        ],
      },
    ],
  },
  packages: {
    eyebrow: "Service Packages",
    heading: "Four clear packages built around how you actually drive.",
    subheading:
      "Every job starts with a 2-minute walk-around and a locked INR estimate before we pick up a pressure lance or spanner.",
    items: [
      {
        id: "express-foam",
        code: "Wash 01",
        name: "Express Snow-Foam & Cabin Reset",
        tagline: "Ideal for weekly Bengaluru dust, traffic film, and rainy splashes.",
        duration: "45 mins",
        startingPriceInr: 499,
        accent: "coral",
        badge: "Most Popular",
        warranty: "Spot-Free RO Finish",
        includes: [
          "Thick pH-neutral snow foam & fresh microfibre mitt wash",
          "High-pressure wheel arch, mud-flap & alloy barrel cleaning",
          "RO-filtered rinse + forced air and plush towel dry",
          "Full cabin vacuum, dashboard matte dressing & tyre shine",
        ],
      },
      {
        id: "interior-sanitization",
        code: "Spa 02",
        name: "Deep Cabin, Leather & AC Steam Spa",
        tagline: "Clears coffee spills, monsoon dampness, and stale AC vents.",
        duration: "2.5 hrs",
        startingPriceInr: 1899,
        accent: "cobalt",
        badge: "Family Pick",
        warranty: "30-Day Fresh Cabin",
        includes: [
          "Complete Express Snow-Foam exterior wash included",
          "Hot-water extraction for fabric seats, carpets & boot liner",
          "pH-balanced leather nourishment for seats & steering wheel",
          "Dry-steam AC vent sanitization & cabin filter blow-out",
        ],
      },
      {
        id: "ceramic-9h",
        code: "Coat 03",
        name: "Swirl-Cut & 9H Ceramic Armour",
        tagline: "Deep candy gloss that shields against UV, bird droppings & grime.",
        duration: "1 day",
        startingPriceInr: 16999,
        accent: "aqua",
        badge: "3-Yr Warranty",
        warranty: "Includes 2 Free Booster Washes",
        includes: [
          "Iron fallout, tar dissolve & fine-grade clay decontamination",
          "2-stage machine polish removing 85%+ swirl marks",
          "Dual-layer 9H SiO2 ceramic coat on paint, lamps & trim",
          "Hydrophobic rain-repellent coating on windshield & ORVMs",
        ],
      },
      {
        id: "periodic-garage",
        code: "Service 04",
        name: "Periodic Pitstop & 3D Alignment",
        tagline: "Synthetic oil service, brake overhaul & laser wheel alignment.",
        duration: "3 hrs",
        startingPriceInr: 3499,
        accent: "amber",
        badge: "Multi-Brand Bay",
        warranty: "6-Month Service Warranty",
        includes: [
          "Fully synthetic 5W-30 / 0W-20 oil + OEM-spec oil & air filters",
          "Brake pad cleaning, caliper pin greasing & fluid top-up",
          "4-wheel 3D laser alignment & computerized wheel balancing",
          "OBD-II diagnostic scan, battery health & suspension check",
        ],
      },
    ],
  },
  priceList: {
    eyebrow: "Transparent INR Rate Card",
    heading: "Choose your vehicle body style to check exact pricing.",
    subheading:
      "Select your segment below to compare wash, detailing, and mechanical rates side by side.",
    categories: [
      { id: "hatchback", label: "Hatchback", examples: "Swift, i20, Baleno, Tiago" },
      { id: "sedan", label: "Sedan", examples: "City, Verna, Slavia, Virtus" },
      { id: "suv", label: "Compact SUV / MPV", examples: "Creta, Nexon, Seltos, Innova" },
      { id: "luxury", label: "Full SUV / Luxury", examples: "Fortuner, XUV700, 3 Series, Q5" },
      { id: "twowheeler", label: "Two-Wheeler", examples: "Scooters & 150–650cc Bikes" },
    ],
    rows: [
      {
        id: "foam-wash",
        category: "Wash & Coat",
        service: "Express Snow-Foam Wash + Cabin Vacuum",
        duration: "45 min",
        notes: "RO soft water, snow foam, interior vacuum & tyre dressing",
        pricesInr: { hatchback: 499, sedan: 599, suv: 699, luxury: 899, twowheeler: 249 },
      },
      {
        id: "underbody-wash",
        category: "Wash & Coat",
        service: "Hydraulic Underbody Blast + Carnauba Wax",
        duration: "60 min",
        notes: "High-pressure chassis mud flush + warm spray wax sealant",
        pricesInr: { hatchback: 799, sedan: 899, suv: 1099, luxury: 1399, twowheeler: 399 },
      },
      {
        id: "interior-spa",
        category: "Detailing",
        service: "Deep Interior & AC Vent Steam Spa",
        duration: "2.5 hrs",
        notes: "Seat shampoo or leather care, roof liner clean & ozone refresh",
        pricesInr: { hatchback: 1899, sedan: 2199, suv: 2599, luxury: 3199, twowheeler: 599 },
      },
      {
        id: "headlight-restore",
        category: "Detailing",
        service: "Yellowed Headlamp Sanding & UV Clear Coat",
        duration: "50 min",
        notes: "Wet-sand 1000–3000 grit, machine polish & UV polymer seal",
        pricesInr: { hatchback: 899, sedan: 899, suv: 999, luxury: 1299, twowheeler: 449 },
      },
      {
        id: "ceramic-coat",
        category: "Detailing",
        service: "2-Stage Paint Correction + 9H Ceramic (3-Yr)",
        duration: "1 day",
        notes: "Includes 2 annual maintenance wash & ceramic top-ups",
        pricesInr: { hatchback: 16999, sedan: 18999, suv: 21999, luxury: 26999, twowheeler: 4999 },
      },
      {
        id: "alignment-balance",
        category: "Mechanical",
        service: "3D Laser Wheel Alignment + 4-Wheel Balancing",
        duration: "45 min",
        notes: "Before/after camber-caster printout + alloy weights",
        pricesInr: { hatchback: 899, sedan: 999, suv: 1199, luxury: 1599, twowheeler: 349 },
      },
      {
        id: "periodic-service",
        category: "Mechanical",
        service: "Periodic Synthetic Oil Service + 40-Pt Check",
        duration: "3 hrs",
        notes: "Synthetic oil, genuine filter, brake clean & OBD-II scan",
        pricesInr: { hatchback: 3499, sedan: 3999, suv: 4699, luxury: 7499, twowheeler: 1199 },
      },
    ],
  },
  booking: {
    eyebrow: "Book Your Bay",
    heading: "Reserve a time window in 30 seconds — pay after inspection.",
    subheading:
      "Choose your vehicle type, service package, and preferred slot. Confirm right here or send the summary directly to our WhatsApp desk.",
    pickupRadiusNote:
      "Free doorstep pickup & drop within 5 km of Indiranagar 100ft Road on packages ₹1,899+.",
    slots: [
      { id: "slot-0800", time: "08:00 AM", bay: "Wash Bay 01", spotsLeft: 2 },
      { id: "slot-0930", time: "09:30 AM", bay: "Wash Bay 02", spotsLeft: 1 },
      { id: "slot-1130", time: "11:30 AM", bay: "Detail Bay 04", spotsLeft: 3 },
      { id: "slot-1400", time: "02:00 PM", bay: "Pit Lift 05", spotsLeft: 2 },
      { id: "slot-1630", time: "04:30 PM", bay: "Wash Bay 01", spotsLeft: 4 },
      { id: "slot-1830", time: "06:30 PM", bay: "Express Bay 03", spotsLeft: 2 },
    ],
    bayImage: {
      src: "/images/garage-service-bay.jpg",
      alt: "Clean multi-bay automotive mechanical and alignment workshop",
      caption: "Hydraulic Lift Bays 05–06 · 3D Alignment & OBD-II Diagnostics",
    },
  },
  reviews: {
    eyebrow: "Driver Reviews",
    heading: "Trusted by Bengaluru daily commuters and weekend tourers.",
    items: [
      {
        id: "rev-1",
        ownerName: "Arjun Kulkarni",
        vehicle: "2023 Hyundai Creta · KA 03",
        service: "9H Ceramic Armour",
        quote:
          "Brought my dark-blue Creta back from a Sakleshpur monsoon drive caked in red mud. Zero swirl marks under their LEDs and rainwater just beads straight off.",
        accent: "coral",
      },
      {
        id: "rev-2",
        ownerName: "Meenakshi Iyer",
        vehicle: "2021 Honda City · KA 05",
        service: "Periodic Pitstop + Alignment",
        quote:
          "They showed me the worn brake pads and alignment printout before replacing a single part. Paid the exact ₹4,998 quoted online with zero surprise add-ons.",
        accent: "cobalt",
      },
      {
        id: "rev-3",
        ownerName: "Rohan Deshmukh",
        vehicle: "2022 Tata Nexon EV · KA 01",
        service: "Deep Cabin & AC Steam Spa",
        quote:
          "Careful dry-steam cleaning around the EV console and spotless fabric extraction after a coffee spill. Keys were handed back right at my 4:30 PM slot.",
        accent: "aqua",
      },
    ],
  },
  faq: {
    eyebrow: "Common Questions",
    heading: "Everything to know before you pull into the bay.",
    items: [
      {
        question: "Do you use borewell water or filtered water for washes?",
        answer:
          "All wash bays run on dedicated RO-treated water (TDS kept under 40 ppm), so dark metallic paints and black gloss trims dry without chalky mineral rings.",
      },
      {
        question: "Is 9H ceramic coating safe for matte wraps or brand-new cars?",
        answer:
          "Yes. For brand-new cars under 6 months, we skip heavy cutting and perform a gentle jewelling polish before ceramic bonding. For matte PPF or wraps, we apply a dedicated non-gloss matte sealant.",
      },
      {
        question: "Does periodic servicing here void my car's manufacturer warranty?",
        answer:
          "No. We use OEM-spec synthetic engine oils and genuine filters matched to your chassis/VIN, and provide itemized GST tax invoices for your service history.",
      },
      {
        question: "How does doorstep pickup and drop work?",
        answer:
          "Available within a 5 km radius of Indiranagar 100ft Road. Our uniformed driver sends a 6-photo walk-around condition check on WhatsApp before driving your vehicle to the bay.",
      },
    ],
  },
  footer: {
    about:
      "A vibrant, transparent neighbourhood car wash studio and multi-brand auto garage built for Indian roads, monsoon grime, and quick weekend pitstops.",
    copyright:
      "© 2026 KromBay Auto Care. Template sample brand — customize all copy, colours & rates in site.config.ts.",
    paymentMethods: ["UPI / GPay / PhonePe", "Visa / Mastercard / RuPay", "GST Tax Invoice"],
  },
};
