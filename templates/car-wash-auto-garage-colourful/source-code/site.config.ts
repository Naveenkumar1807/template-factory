export interface ThemePalette {
  canvas: string;
  surface: string;
  card: string;
  textPrimary: string;
  textMuted: string;
  border: string;
  accentPrimary: string;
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
  shortLabel: string;
  examples: string;
}

export interface ServicePackage {
  id: string;
  stepTag: string;
  name: string;
  tagline: string;
  duration: string;
  badge: string;
  warranty: string;
  image: {
    src: string;
    alt: string;
  };
  pricesByVehicle: Record<VehicleCategoryId, number>;
  includes: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  detail: string;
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

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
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
  rating: number;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TrustMetric {
  label: string;
  value: string;
  sublabel: string;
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
    instagramHandle: string;
    youtubeHandle: string;
  };
  nav: { label: string; href: string }[];
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: {
      src: string;
      alt: string;
    };
  };
  trustStrip: TrustMetric[];
  marquee: {
    items: string[];
  };
  packages: {
    heading: string;
    subheading: string;
    items: ServicePackage[];
  };
  process: {
    heading: string;
    subheading: string;
    steps: ProcessStep[];
  };
  beforeAfter: {
    heading: string;
    subheading: string;
    cases: BeforeAfterCase[];
    galleryHeading: string;
    gallerySubheading: string;
    gallery: GalleryPhoto[];
  };
  reviews: {
    heading: string;
    subheading: string;
    items: ReviewItem[];
  };
  priceList: {
    heading: string;
    subheading: string;
    categories: VehicleCategory[];
    rows: PriceListItem[];
  };
  faq: {
    heading: string;
    subheading: string;
    pickupHighlight: string;
    items: FaqItem[];
  };
  booking: {
    heading: string;
    subheading: string;
    pickupRadiusNote: string;
    slots: BookingSlot[];
    mapTitle: string;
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
    tagline: "Snow-Foam Studio, 9H Ceramic & Multi-Brand Garage",
    city: "Bengaluru",
    area: "Indiranagar 100ft Rd",
    gstNote: "All INR rates include 18% GST — zero hidden charges",
  },
  theme: {
    light: {
      canvas: "#FAF9F6",
      surface: "#F2F0EB",
      card: "#FFFFFF",
      textPrimary: "#12151C",
      textMuted: "#565D6D",
      border: "#E5E1D8",
      accentPrimary: "#F04E23",
    },
    dark: {
      canvas: "#0B0E14",
      surface: "#131822",
      card: "#191F2C",
      textPrimary: "#F5F7FA",
      textMuted: "#9BA3B4",
      border: "#252D3D",
      accentPrimary: "#FF6B42",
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
      "Hi KromBay! I'd like to book a car wash or garage bay slot. Could you share today's availability?",
    email: "bookings@krombaysample.in",
    addressLine1: "742, 100 Feet Road, HAL 2nd Stage",
    addressLine2: "Indiranagar, Bengaluru, Karnataka 560038",
    hours: "Open daily · 7:30 AM – 9:00 PM",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=100+Feet+Road+Indiranagar+Bengaluru&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru",
    instagramHandle: "@krombay.autocare",
    youtubeHandle: "@krombaystudio",
  },
  nav: [
    { label: "Packages", href: "#packages" },
    { label: "Process", href: "#process" },
    { label: "Results", href: "#transformations" },
    { label: "Pricing", href: "#price-list" },
    { label: "Book", href: "#booking" },
  ],
  hero: {
    headline: "Spot-free snow foam, 9H ceramic & honest car care.",
    subheadline:
      "Skip harsh borewell washes and surprise workshop bills. Pull into our Indiranagar bays for RO-filtered foam washes, swirl-free ceramic detailing, and upfront INR servicing.",
    primaryCta: { label: "Book a Bay Slot", href: "#booking" },
    secondaryCta: { label: "See INR Pricing", href: "#price-list" },
    image: {
      src: "/images/hero-foam-bay.jpg",
      alt: "Hatchback receiving thick snow-foam wash inside KromBay detailing bay",
    },
  },
  trustStrip: [
    {
      value: "3-Year Warranty",
      label: "9H SiO2 Ceramic",
      sublabel: "IR-cured with 2 annual booster washes",
    },
    {
      value: "4.9 / 5 Rating",
      label: "1,400+ Google Reviews",
      sublabel: "Indiranagar 100ft Road Studio",
    },
    {
      value: "12,800+ Cars",
      label: "Detailed & Serviced",
      sublabel: "Hatchbacks, Sedans, SUVs & Bikes",
    },
    {
      value: "< 40 ppm TDS",
      label: "RO-Filtered Water",
      sublabel: "Zero hard-water mineral spotting",
    },
  ],
  marquee: {
    items: [
      "Snow-Foam Wash ₹499",
      "9H Ceramic Coating",
      "3D Laser Wheel Alignment",
      "Monsoon Underbody Blast",
      "Dry-Steam AC Sanitization",
      "OBD-II Diagnostics",
      "RO Mineral-Free Water",
      "45-Min Express Bay",
    ],
  },
  packages: {
    heading: "Detailing & mechanical packages built for Indian roads.",
    subheading:
      "Select your vehicle segment to preview exact GST-inclusive INR pricing before booking a bay.",
    items: [
      {
        id: "express-foam",
        stepTag: "Wash 01",
        name: "Express Snow-Foam & Cabin Reset",
        tagline: "Weekly Bengaluru dust, traffic film, and rainy road grime cleared in 45 minutes.",
        duration: "45 mins",
        badge: "Most Popular",
        warranty: "Spot-Free RO Finish",
        image: {
          src: "/images/hero-foam-bay.jpg",
          alt: "Sport hatchback coated in dense snow foam inside studio wash bay",
        },
        pricesByVehicle: {
          hatchback: 499,
          sedan: 599,
          suv: 699,
          luxury: 899,
          twowheeler: 249,
        },
        includes: [
          "Thick pH-neutral snow foam & fresh two-bucket microfibre mitt wash",
          "High-pressure wheel arch, mud-flap & alloy barrel brushing",
          "RO-filtered rinse + forced-air blower & plush towel dry",
          "Full cabin vacuum, matte dashboard dressing & tyre shine",
        ],
      },
      {
        id: "interior-sanitization",
        stepTag: "Spa 02",
        name: "Deep Cabin, Leather & AC Steam Spa",
        tagline: "Removes monsoon dampness, coffee spills, and stale AC vent odours.",
        duration: "2.5 hrs",
        badge: "Monsoon Essential",
        warranty: "30-Day Fresh Cabin",
        image: {
          src: "/images/before-hatch-dusty.jpg",
          alt: "Hatchback ready for deep decontamination and cabin steam spa",
        },
        pricesByVehicle: {
          hatchback: 1899,
          sedan: 2199,
          suv: 2599,
          luxury: 3199,
          twowheeler: 599,
        },
        includes: [
          "Complete Express Snow-Foam exterior wash included",
          "Hot-water extraction for fabric upholstery, carpets & boot liner",
          "pH-balanced leather conditioning for seats & steering wheel",
          "Dry-steam AC vent sanitization & cabin filter blow-out",
        ],
      },
      {
        id: "ceramic-9h",
        stepTag: "Coat 03",
        name: "Swirl-Cut & 9H Ceramic Armour",
        tagline: "Deep mirror gloss that repels monsoon mud, UV fade, and bird droppings.",
        duration: "1 day",
        badge: "3-Yr Warranty",
        warranty: "2 Free Booster Washes",
        image: {
          src: "/images/after-ceramic-suv.jpg",
          alt: "Cobalt blue SUV fender and headlamp gleaming with 9H ceramic mirror gloss",
        },
        pricesByVehicle: {
          hatchback: 16999,
          sedan: 18999,
          suv: 21999,
          luxury: 26999,
          twowheeler: 4999,
        },
        includes: [
          "Iron fallout remover, tar dissolve & fine clay decontamination",
          "2-stage machine paint correction removing 85%+ swirl marks",
          "Dual-layer 9H SiO2 ceramic coat cured under infrared lamps",
          "Hydrophobic rain-repellent coating on windshield & mirrors",
        ],
      },
      {
        id: "periodic-garage",
        stepTag: "Service 04",
        name: "Periodic Pitstop & 3D Alignment",
        tagline: "Synthetic engine oil service, brake overhaul & laser wheel alignment.",
        duration: "3 hrs",
        badge: "Multi-Brand Bay",
        warranty: "6-Month Service Warranty",
        image: {
          src: "/images/garage-service-bay.jpg",
          alt: "Clean multi-bay mechanical workshop with hydraulic lift and alignment tools",
        },
        pricesByVehicle: {
          hatchback: 3499,
          sedan: 3999,
          suv: 4699,
          luxury: 7499,
          twowheeler: 1199,
        },
        includes: [
          "Fully synthetic 5W-30 / 0W-20 oil + OEM-spec oil & air filters",
          "Brake pad cleaning, caliper pin greasing & fluid top-up",
          "4-wheel 3D laser alignment & computerized wheel balancing",
          "OBD-II diagnostic health scan, battery & suspension check",
        ],
      },
    ],
  },
  process: {
    heading: "Four disciplined bay steps on every detailing job.",
    subheading:
      "We never dry-wipe dusty paint or rush curing times. Every vehicle moves through controlled lighting, soft RO water, and fresh microfibres.",
    steps: [
      {
        number: "01",
        title: "Snow-Foam Pre-Wash",
        duration: "10 mins",
        description:
          "Citrus traffic-film pre-soak followed by thick pH-neutral snow foam lifts abrasive highway grit off clearcoat before a mitt ever touches your car.",
        detail: "120-bar fan lance · RO soft water",
      },
      {
        number: "02",
        title: "Two-Bucket Decontamination",
        duration: "25 mins",
        description:
          "Grit-guarded wash and rinse buckets paired with dedicated alloy brushes, iron-fallout gel, and fine clay bar extract embedded brake dust and tree sap.",
        detail: "Fresh 600 GSM mitts per panel",
      },
      {
        number: "03",
        title: "Paint Correction",
        duration: "2–4 hrs",
        description:
          "Dual-action machine polishing under high-CRI inspection lamps safely levels spiderweb swirls, water-etch marks, and micro-scratches.",
        detail: "Ultrasonic clearcoat gauge check",
      },
      {
        number: "04",
        title: "Ceramic Cure",
        duration: "1–2 hrs",
        description:
          "Panel-wiped bare clearcoat receives dual-layer 9H SiO2 ceramic coating baked under short-wave infrared lamps for a 112° hydrophobic bead.",
        detail: "IR-cured · 3-year warranty card",
      },
    ],
  },
  beforeAfter: {
    heading: "Slide across real monsoon & highway cleanups.",
    subheading:
      "Drag the divider or use arrow keys to inspect locked-angle transformations under our studio inspection lights.",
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
    galleryHeading: "Inside the Indiranagar studio bays",
    gallerySubheading: "Click any photo to open full-screen studio view (Arrow keys & Escape supported).",
    gallery: [
      {
        id: "gal-foam",
        src: "/images/hero-foam-bay.jpg",
        alt: "Hatchback receiving dense snow-foam pre-wash under studio LED hexagons",
        title: "Wash Bay 01 — Snow-Foam Pre-Soak",
        caption: "pH-neutral snow foam dwelling on clearcoat prior to two-bucket contact wash.",
      },
      {
        id: "gal-ceramic",
        src: "/images/after-ceramic-suv.jpg",
        alt: "Finished cobalt SUV quarter panel and alloy rim after 9H ceramic cure",
        title: "Detail Bay 04 — 9H Ceramic Mirror Cure",
        caption: "Dual-layer SiO2 gloss finish inspected under 5000K colour-match lighting.",
      },
      {
        id: "gal-mud",
        src: "/images/before-mud-suv.jpg",
        alt: "Cobalt SUV arriving coated in Sakleshpur monsoon mud and road tar",
        title: "Intake Check — Post-Monsoon SUV Arrival",
        caption: "Walk-around condition check before hydraulic underbody flush and decontamination.",
      },
      {
        id: "gal-dusty",
        src: "/images/before-hatch-dusty.jpg",
        alt: "Hatchback coated in fine highway dust prior to foam reset",
        title: "Intake Check — Highway Dust Reset",
        caption: "Dry dust safely lifted with citrus pre-soak and RO water instead of dry wiping.",
      },
      {
        id: "gal-lift",
        src: "/images/garage-service-bay.jpg",
        alt: "Multi-brand mechanical lift and 3D wheel alignment service bay",
        title: "Pit Lift 05 — Mechanical & Alignment Bay",
        caption: "Hydraulic two-post lift, torque-calibrated tools, and 3D laser alignment rack.",
      },
    ],
  },
  reviews: {
    heading: "Trusted by Bengaluru daily commuters and weekend tourers.",
    subheading: "Verified drive-in customers from Indiranagar, Koramangala, and Whitefield.",
    items: [
      {
        id: "rev-1",
        ownerName: "Arjun Kulkarni",
        vehicle: "2023 Hyundai Creta · KA 03",
        service: "9H Ceramic Armour",
        rating: 5,
        quote:
          "Brought my dark-blue Creta back from a Sakleshpur monsoon drive caked in red mud. Zero swirl marks under their LEDs and rainwater just beads straight off.",
      },
      {
        id: "rev-2",
        ownerName: "Meenakshi Iyer",
        vehicle: "2021 Honda City · KA 05",
        service: "Periodic Pitstop + Alignment",
        rating: 5,
        quote:
          "They showed me the worn brake pads and alignment printout before replacing a single part. Paid the exact ₹4,998 quoted online with zero surprise add-ons.",
      },
      {
        id: "rev-3",
        ownerName: "Rohan Deshmukh",
        vehicle: "2022 Tata Nexon EV · KA 01",
        service: "Deep Cabin & AC Steam Spa",
        rating: 5,
        quote:
          "Careful dry-steam cleaning around the EV console and spotless fabric extraction after a coffee spill. Keys were handed back right at my 4:30 PM slot.",
      },
      {
        id: "rev-4",
        ownerName: "Kavita Menon",
        vehicle: "2024 Volkswagen Virtus · KA 04",
        service: "Express Snow-Foam Wash",
        rating: 5,
        quote:
          "Because they wash with RO soft water, my black trim and metallic paint dry completely spotless in 45 minutes. Easily the cleanest bay on 100ft Road.",
      },
    ],
  },
  priceList: {
    heading: "Transparent INR rate card by vehicle body style.",
    subheading:
      "Compare Hatchback vs SUV rates at a glance or select your exact segment to pre-fill your booking.",
    categories: [
      { id: "hatchback", label: "Hatchback", shortLabel: "Hatchback", examples: "Swift, i20, Baleno, Tiago" },
      { id: "sedan", label: "Sedan", shortLabel: "Sedan", examples: "City, Verna, Slavia, Virtus" },
      { id: "suv", label: "Compact SUV / MPV", shortLabel: "Compact SUV", examples: "Creta, Nexon, Seltos, Innova" },
      { id: "luxury", label: "Full SUV / Luxury", shortLabel: "Full SUV", examples: "Fortuner, XUV700, 3 Series, Q5" },
      { id: "twowheeler", label: "Two-Wheeler", shortLabel: "2-Wheeler", examples: "Scooters & 150–650cc Bikes" },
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
  faq: {
    heading: "Questions drivers ask before pulling in.",
    subheading:
      "Clear answers on ceramic durability, monsoon maintenance, water purity, and free doorstep pickup.",
    pickupHighlight:
      "Free doorstep pickup & drop within 5 km of Indiranagar 100ft Road on packages ₹1,899 and above.",
    items: [
      {
        question: "How long does 9H ceramic coating actually last in Indian weather?",
        answer:
          "Our dual-layer 9H SiO2 coating is warranted for 3 years against peeling, oxidation, and UV fade. It includes 2 complimentary annual maintenance washes where we decontaminate road film and apply a SiO2 booster top-coat.",
      },
      {
        question: "How should I care for my car during heavy Bengaluru monsoons?",
        answer:
          "Avoid wiping wet mud off dry panels with a duster—that causes 90% of swirl marks. Rinse mud off with soft water or book a 45-minute RO snow-foam wash plus an underbody chassis blast every 2–3 weeks in rainy months.",
      },
      {
        question: "Do you use borewell water or RO-filtered soft water?",
        answer:
          "Every wash bay runs on dedicated RO-treated water kept below 40 ppm TDS, so dark metallic paints, piano-black pillars, and chrome trims dry without chalky mineral rings.",
      },
      {
        question: "How does your 5 km doorstep pickup and drop work?",
        answer:
          "Available within 5 km of Indiranagar 100ft Road (Domlur, Ulsoor, Jeevanbheemanagar, Koramangala 1st–4th Block). Our uniformed driver sends a 6-photo walk-around condition check on WhatsApp before driving your vehicle to the bay.",
      },
      {
        question: "Does periodic servicing at KromBay void my manufacturer warranty?",
        answer:
          "No. We use OEM-spec synthetic engine oils and genuine filters matched to your chassis/VIN, and issue itemized GST tax invoices for your official service record.",
      },
    ],
  },
  booking: {
    heading: "Reserve your bay slot in 30 seconds.",
    subheading:
      "Lock a time window online with zero advance payment — inspect the bay estimate first and pay via UPI, card, or cash after completion.",
    pickupRadiusNote:
      "Free 5 km doorstep pickup & drop on packages ₹1,899+.",
    slots: [
      { id: "slot-0800", time: "08:00 AM", bay: "Wash Bay 01", spotsLeft: 2 },
      { id: "slot-0930", time: "09:30 AM", bay: "Wash Bay 02", spotsLeft: 1 },
      { id: "slot-1130", time: "11:30 AM", bay: "Detail Bay 04", spotsLeft: 3 },
      { id: "slot-1400", time: "02:00 PM", bay: "Pit Lift 05", spotsLeft: 2 },
      { id: "slot-1630", time: "04:30 PM", bay: "Wash Bay 01", spotsLeft: 4 },
      { id: "slot-1830", time: "06:30 PM", bay: "Express Bay 03", spotsLeft: 2 },
    ],
    mapTitle: "Find our Indiranagar 100ft Road bays",
  },
  footer: {
    about:
      "A bright, transparent neighbourhood car wash studio, 9H ceramic bay, and multi-brand auto garage built for Indian roads and monsoon care.",
    copyright:
      "© 2026 KromBay Auto Care. Template sample brand — customize all copy, colours & rates in site.config.ts.",
    paymentMethods: ["UPI / GPay / PhonePe", "Visa / Mastercard / RuPay", "GST Tax Invoice"],
  },
};
