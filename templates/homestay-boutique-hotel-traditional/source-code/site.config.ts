export type RoomCategory = "Courtyard Rooms" | "Jharokha Suites" | "Family Haveli";
export type GalleryCategory = "All" | "Courtyard" | "Suites" | "Dining" | "Architecture";

export interface RoomItem {
  id: string;
  name: string;
  category: RoomCategory;
  wing: string;
  areaSqFt: string;
  occupancy: string;
  bedType: string;
  view: string;
  ratePerNightInr: number;
  weekendRateInr: number;
  featured?: boolean;
  summary: string;
  dossierNote: string;
  highlights: string[];
  amenities: string[];
  image: string;
  imageAlt: string;
}

export interface TrustItem {
  value: string;
  label: string;
  detail: string;
}

export interface StoryChapter {
  index: string;
  label: string;
  title: string;
  body: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  span: "wide" | "tall" | "standard";
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  origin: string;
  suiteStayed: string;
  staySeason: string;
  rating: string;
}

export interface PricingTier {
  id: string;
  roomId: string;
  name: string;
  subtitle: string;
  weekdayInr: number;
  weekendRetreatInr: number;
  unitLabel: string;
  highlighted?: boolean;
  badge?: string;
  inclusions: string[];
  ctaLabel: string;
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
    established: string;
    locationLabel: string;
    tagline: string;
  };
  theme: {
    defaultMode: "light" | "dark";
    light: {
      canvas: string;
      surface: string;
      card: string;
      ink: string;
      muted: string;
      hairline: string;
      indigo: string;
      sindoor: string;
      brass: string;
      teak: string;
    };
    dark: {
      canvas: string;
      surface: string;
      card: string;
      ink: string;
      muted: string;
      hairline: string;
      indigo: string;
      sindoor: string;
      brass: string;
      teak: string;
    };
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    ogImage: string;
    locale: string;
    priceRange: string;
  };
  navigation: {
    links: { label: string; href: string }[];
    ctaLabel: string;
  };
  hero: {
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  trust: {
    items: TrustItem[];
  };
  rooms: {
    heading: string;
    intro: string;
    categories: ("All" | RoomCategory)[];
    currencySymbol: string;
    taxNote: string;
    selectCta: string;
    dossierCta: string;
    items: RoomItem[];
  };
  story: {
    heading: string;
    intro: string;
    quote: string;
    quoteAuthor: string;
    chapters: StoryChapter[];
  };
  gallery: {
    heading: string;
    intro: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  testimonials: {
    heading: string;
    intro: string;
    items: TestimonialItem[];
  };
  pricing: {
    heading: string;
    intro: string;
    weekdayLabel: string;
    weekendLabel: string;
    weekdaySubnote: string;
    weekendSubnote: string;
    tiers: PricingTier[];
  };
  faqs: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  enquiry: {
    heading: string;
    intro: string;
    mealPlans: {
      id: string;
      label: string;
      surchargePerNightInr: number;
      note: string;
    }[];
    policies: {
      label: string;
      value: string;
    }[];
    seasonalNote: string;
    submitLabel: string;
    whatsappDispatchLabel: string;
  };
  contact: {
    addressLines: string[];
    phone: string;
    email: string;
    checkInOut: string;
    whatsappNumber: string; // Digits only with country code, e.g. 919829011442
    whatsappDefaultMessage: string;
    whatsappButtonLabel: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  footer: {
    heritageNote: string;
    copyright: string;
    quickLinks: { label: string; href: string }[];
    socials: { label: string; href: string }[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Aangan Haveli",
    shortName: "Aangan",
    established: "Est. 1894",
    locationLabel: "Lal Ghat, Udaipur",
    tagline:
      "Restored 19th-century Mewar residence on the quiet eastern shore of Lake Pichola.",
  },
  theme: {
    defaultMode: "light",
    light: {
      canvas: "#FAF5EB",
      surface: "#F2E9D8",
      card: "#FFFFFF",
      ink: "#231A14",
      muted: "#6E5D51",
      hairline: "#DDD0BA",
      indigo: "#1F4E79",
      sindoor: "#B83B2B",
      brass: "#A67B38",
      teak: "#5A3923",
    },
    dark: {
      canvas: "#14100D",
      surface: "#1D1713",
      card: "#271F19",
      ink: "#F5EFE4",
      muted: "#B5A598",
      hairline: "#3A2F27",
      indigo: "#6899C8",
      sindoor: "#D96B5A",
      brass: "#D99B4E",
      teak: "#C9A57C",
    },
  },
  seo: {
    title: "Aangan Haveli | Heritage Homestay & Boutique Hotel in Udaipur",
    description:
      "An intimate 8-suite restored 1894 Mewar haveli near Lake Pichola, Udaipur. Hand-plastered chuna suites, home-cooked Rajasthani thalis, plunge courtyard, and direct WhatsApp booking.",
    keywords: [
      "Udaipur heritage homestay",
      "boutique hotel Lake Pichola",
      "traditional Rajasthan haveli stay",
      "Aangan Haveli Udaipur",
      "family boutique hotel India",
    ],
    siteUrl: "https://aanganhaveli.example",
    ogImage: "/images/hero-homestay.jpg",
    locale: "en_IN",
    priceRange: "₹6,800 – ₹16,500",
  },
  navigation: {
    links: [
      { label: "Suites", href: "#rooms" },
      { label: "The House", href: "#story" },
      { label: "Gallery", href: "#gallery" },
      { label: "Tariffs", href: "#pricing" },
      { label: "Availability", href: "#enquiry" },
    ],
    ctaLabel: "Check Dates",
  },
  hero: {
    headline: "Quiet mornings around a carved teak courtyard.",
    lead: "Eight lime-plastered suites tucked inside a family-custodied 1894 residence, two minutes on foot from Lake Pichola.",
    primaryCta: "Enquire Availability",
    secondaryCta: "Explore Suites",
    image: "/images/hero-homestay.jpg",
    imageAlt:
      "Carved Burma teak columns, Athangudi patterned tiles, tropical courtyard greens, and a brass urli floating with fresh marigolds inside Aangan Haveli",
  },
  trust: {
    items: [
      {
        value: "4.94 / 5",
        label: "Guest Rating",
        detail: "Across 340+ verified stays",
      },
      {
        value: "8 Suites",
        label: "Intimate Scale",
        detail: "Restored 1894 Mewar wings",
      },
      {
        value: "2 Min Walk",
        label: "Lake Pichola",
        detail: "Quiet Lal Ghat waterfront",
      },
      {
        value: "Zero Fees",
        label: "Direct Family Desk",
        detail: "Breakfast & chai included",
      },
    ],
  },
  rooms: {
    heading: "Eight individually restored chambers across two wings.",
    intro:
      "No two suites share a floor plan. Each room pairs hand-slaked chuna lime walls with Jodhpur indigo cottons, woven dhurries, and solid Burma teak joinery.",
    categories: ["All", "Courtyard Rooms", "Jharokha Suites", "Family Haveli"],
    currencySymbol: "₹",
    taxNote:
      "All tariffs include home-cooked Mewari breakfast and evening courtyard chai. Applicable 12% GST extra.",
    selectCta: "Enquire This Suite",
    dossierCta: "Suite Dossier",
    items: [
      {
        id: "maharana-jharokha",
        name: "Maharana Jharokha Suite",
        category: "Jharokha Suites",
        wing: "Upper Courtyard Wing",
        areaSqFt: "520 sq ft",
        occupancy: "2 Adults + 1 Child",
        bedType: "Teak Four-Poster King",
        view: "Central Chowk & Old City",
        ratePerNightInr: 13500,
        weekendRateInr: 15200,
        featured: true,
        summary:
          "Anchored by carved sandstone arches and an airy sleeping alcove dressed in Jodhpur indigo linens, opening onto our sunlit upper verandah.",
        dossierNote:
          "Originally the winter parlour of the Mehta family residence, featuring restored teak beams, hand-trowelled lime plaster that cools naturally by 4°C, and a private brass soaking bath.",
        highlights: [
          "Carved stone window bay with bolsters and reading lamp",
          "Hand-block-printed Jodhpur indigo canopy linens",
          "Deep brass-accented bathing chamber with rain shower",
          "Sunrise kulhad chai delivered to your private verandah",
        ],
        amenities: [
          "Silent Split AC",
          "Fibre Mesh Wi-Fi",
          "Vetiver Bath Apothecary",
          "Breakfast Included",
        ],
        image: "/images/courtyard-dining.jpg",
        imageAlt:
          "Carved cusped sandstone arches, terracotta chuna-plaster walls, and patterned indigo courtyard tiles at Aangan Haveli",
      },
      {
        id: "neem-plunge-suite",
        name: "Neem Plunge Pavilion",
        category: "Jharokha Suites",
        wing: "Garden Plunge Wing",
        areaSqFt: "460 sq ft",
        occupancy: "2 Adults",
        bedType: "Heritage Teak King",
        view: "Slate Plunge Courtyard",
        ratePerNightInr: 11200,
        weekendRateInr: 12800,
        summary:
          "Tucked beside a tranquil dark-stone plunge pool framed by palm fronds and warm teak sliding doors for quiet twilight swims.",
        dossierNote:
          "Designed for unhurried couples seeking privacy. Floor-to-ceiling timber glass frames open directly onto the shaded water terrace and morning garden walk.",
        highlights: [
          "Direct step-out access to the heated slate plunge pool",
          "Floor-to-ceiling teak framing with woven linen drapes",
          "Outdoor shaded daybeds and brass lantern lighting",
        ],
        amenities: [
          "Plunge Pool Access",
          "Silent Split AC",
          "Espresso & Chai Kettle",
          "Breakfast Included",
        ],
        image: "/images/alibaug-villa.jpg",
        imageAlt:
          "Twilight stone-and-teak garden pavilion overlooking a tranquil dark slate plunge pool surrounded by tropical palms",
      },
      {
        id: "chuna-courtyard",
        name: "Chuna Courtyard Room",
        category: "Courtyard Rooms",
        wing: "Ground Chowk",
        areaSqFt: "340 sq ft",
        occupancy: "2 Adults",
        bedType: "Queen Teakwood",
        view: "Teak Pillared Courtyard",
        ratePerNightInr: 7200,
        weekendRateInr: 8400,
        summary:
          "Step directly through carved timber doorways onto the cool Athangudi-tiled verandah of the central courtyard. Quiet, shaded, and step-free.",
        dossierNote:
          "Positioned on the ground floor beside the brass lotus urli, ideal for solo writers, older travellers preferring zero stairs, and slow winter stays.",
        highlights: [
          "Step-free ground courtyard entry through teak doors",
          "Patterned heritage tiles & hand-loomed Kota dhurries",
          "Dedicated writing desk facing the sunlit colonnade",
        ],
        amenities: [
          "Step-Free Access",
          "Fibre Mesh Wi-Fi",
          "Heritage Ceiling Fan & AC",
          "Breakfast Included",
        ],
        image: "/images/hero-homestay.jpg",
        imageAlt:
          "Carved teak columns and patterned heritage tiles bordering the sunlit central courtyard",
      },
      {
        id: "mewar-family-haveli",
        name: "Mewar Two-Bedroom Haveli Wing",
        category: "Family Haveli",
        wing: "Private Garden & Pond Wing",
        areaSqFt: "840 sq ft",
        occupancy: "4 Adults + 2 Children",
        bedType: "1 King + 2 Twin Beds",
        view: "Lotus Pond & Rain Trees",
        ratePerNightInr: 16500,
        weekendRateInr: 18500,
        summary:
          "Two interconnecting lime-plaster bedrooms joined by a private timber lounge and tranquil garden water court—crafted for families travelling together.",
        dossierNote:
          "Offers complete wing privacy beneath mature rain trees, with a central dining nook for private family thali dinners and complimentary railway or airport pickup.",
        highlights: [
          "Two private bedrooms connected by an indoor sitting diwan",
          "Dedicated verandah facing the lit courtyard lotus pond",
          "Complimentary Udaipur airport or railway transfer",
        ],
        amenities: [
          "2 Interconnecting Suites",
          "Private Dining Verandah",
          "Airport Transfer",
          "Breakfast Included",
        ],
        image: "/images/bandra-duplex.jpg",
        imageAlt:
          "Two-storey stone and teak residence framed by tall rain trees and a lit garden water court at dusk",
      },
      {
        id: "kundan-alcove",
        name: "Kundan Morning Salon Suite",
        category: "Courtyard Rooms",
        wing: "East Sun Wing",
        areaSqFt: "380 sq ft",
        occupancy: "2 Adults",
        bedType: "Queen Canopy Bed",
        view: "Arched Garden Verandah",
        ratePerNightInr: 6800,
        weekendRateInr: 7900,
        summary:
          "Bathed in golden morning light through tall arched teak windows, steps away from our artisanal chai and espresso kitchen bar.",
        dossierNote:
          "Warm terracotta-tinted lime walls and stone ledges echo traditional Mewar niches, giving early risers effortless access to dawn coffee and garden air.",
        highlights: [
          "Tall arched teak-framed windows catching sunrise light",
          "Steps from the morning brass espresso & chai bar",
          "Crisp organic cotton sheets and handcrafted bolsters",
        ],
        amenities: [
          "Sunrise Aspect",
          "Work-Friendly Desk",
          "RO Glass Water Service",
          "Breakfast Included",
        ],
        image: "/images/morning-lounge.jpg",
        imageAlt:
          "Warm lime-plaster morning lounge with arched teak windows, stone counter, and brass coffee bar",
      },
    ],
  },
  story: {
    heading: "How staying at Aangan works, from dawn chai to twilight.",
    intro:
      "Built in 1894 by the Rathore-Mehta household, the house moves to the rhythm of courtyard shade, home cooking, and unhurried conversation.",
    quote:
      "Every threshold keeps the courtyard breeze moving—cooled by water in the central basin and shaded by deep Burma teak eaves.",
    quoteAuthor: "Devendra & Kavita Mehta, Resident Hosts",
    chapters: [
      {
        index: "01",
        label: "Arrival & Welcome",
        title: "Step out of old-city lanes into hushed teak shade.",
        body: "Our caretaker meets you at Lal Ghat with chilled kokum-rose sharbat and takes care of luggage directly to your chamber. There is no reception queue—only a quiet sit-down by the courtyard.",
        detail: "Flexible early arrival lounge and luggage care from 8:00 AM.",
        image: "/images/hero-homestay.jpg",
        imageAlt:
          "Carved Burma teak courtyard with patterned floor tiles and floating marigold blossoms",
      },
      {
        index: "02",
        label: "Dawn Kitchen Ritual",
        title: "Freshly brewed filter coffee, cardamom chai, and warm pastries.",
        body: "Before Udaipur stirs, our morning pantry pours small-batch masala chai and single-estate Chikmagalur espresso alongside hot methi theplas, orchard fruit, and warm bakery croissants.",
        detail: "Included daily from 7:00 AM to 10:30 AM, with Jain options on request.",
        image: "/images/morning-lounge.jpg",
        imageAlt:
          "Morning pantry bar in warm lime plaster with arched windows and brass espresso machine",
      },
      {
        index: "03",
        label: "Afternoon Plunge",
        title: "Linger beside the slate plunge pool under old palms.",
        body: "When the Rajasthan afternoon warms up, guests drift to the garden wing for quiet reading, iced nimbu pani, or a unhurried swim in the shaded stone plunge courtyard.",
        detail: "Heated plunge pool open 7:00 AM – 8:00 PM for resident guests only.",
        image: "/images/alibaug-villa.jpg",
        imageAlt:
          "Shaded garden pavilion overlooking the tranquil dark slate plunge pool at twilight",
      },
      {
        index: "04",
        label: "Lantern-Lit Thali",
        title: "Heirloom Mewari dinners served around candlelit timber.",
        body: "As brass lanterns light the arches and dining salon, our family rasoi prepares seasonal five-course vegetarian thalis—ker sangri, dal baati, and slow-simmered bajra rotis.",
        detail: "Reserve half-board dinners or a private family table before 4:00 PM.",
        image: "/images/malabar-residence.jpg",
        imageAlt:
          "Candlelit timber-panelled evening dining salon opening onto a twilight terrace",
      },
    ],
  },
  gallery: {
    heading: "Light, lime plaster, and quiet water.",
    intro:
      "Explore the teak courtyard, sandstone arches, morning pantry, and twilight plunge wing. Select any frame for full-screen view.",
    categories: ["All", "Courtyard", "Suites", "Dining", "Architecture"],
    items: [
      {
        id: "gal-1",
        title: "Central Teak Chowk",
        category: "Courtyard",
        caption:
          "Carved Burma teak pillars and Athangudi tiles framing the central marigold urli.",
        span: "wide",
        image: "/images/hero-homestay.jpg",
        imageAlt:
          "Central Burma teak courtyard with patterned tiles and tropical greenery",
      },
      {
        id: "gal-2",
        title: "Cusped Sandstone Verandah",
        category: "Dining",
        caption:
          "Indigo-tiled dining colonnade beneath restored Rajasthani arches and brass lanterns.",
        span: "tall",
        image: "/images/courtyard-dining.jpg",
        imageAlt:
          "Sandstone arched courtyard dining colonnade with indigo patterned floor tiles",
      },
      {
        id: "gal-3",
        title: "Morning Lime-Plaster Pantry",
        category: "Dining",
        caption:
          "Golden sunrise through tall arched windows over our brass espresso and chai bar.",
        span: "standard",
        image: "/images/morning-lounge.jpg",
        imageAlt:
          "Sunlit morning lounge and espresso pantry with arched timber windows",
      },
      {
        id: "gal-4",
        title: "Twilight Plunge Pavilion",
        category: "Architecture",
        caption:
          "Quiet dark-stone plunge pool reflecting warm lantern light in the garden wing.",
        span: "standard",
        image: "/images/alibaug-villa.jpg",
        imageAlt:
          "Twilight stone pavilion reflected in a dark slate plunge pool",
      },
      {
        id: "gal-5",
        title: "Garden Lotus Wing",
        category: "Suites",
        caption:
          "Two-storey stone and timber family wing nestled behind mature courtyard trees.",
        span: "standard",
        image: "/images/bandra-duplex.jpg",
        imageAlt:
          "Two-storey heritage stone and timber residence surrounded by lush garden pond",
      },
      {
        id: "gal-6",
        title: "Evening Timber Dining Salon",
        category: "Suites",
        caption:
          "Candlelit private dining salon opening out to breezy evening views.",
        span: "wide",
        image: "/images/malabar-residence.jpg",
        imageAlt:
          "Warm timber-panelled evening dining salon with candlelit stone table",
      },
    ],
  },
  testimonials: {
    heading: "Notes from our guest register.",
    intro:
      "Reflections shared by travellers, architects, and families who made Aangan Haveli their Udaipur home.",
    items: [
      {
        id: "rev-1",
        quote:
          "We arrived exhausted from Delhi and within ten minutes of sitting beside the marigold urli with cardamom chai, the entire pace of our trip softened. The lime-plaster rooms stay remarkably cool and quiet.",
        guestName: "Meera & Rohan Kulkarni",
        origin: "Pune, Maharashtra",
        suiteStayed: "Maharana Jharokha Suite",
        staySeason: "November Stay · 4 Nights",
        rating: "5.0 / 5",
      },
      {
        id: "rev-2",
        quote:
          "Every detail feels cared for by a family rather than managed by a chain. The evening thali on the indigo-tiled verandah and the dawn heritage walk through Lal Ghat were highlights of our three weeks in India.",
        guestName: "Dr. Siddharth Nair",
        origin: "Bengaluru, Karnataka",
        suiteStayed: "Neem Plunge Pavilion",
        staySeason: "January Stay · 3 Nights",
        rating: "5.0 / 5",
      },
      {
        id: "rev-3",
        quote:
          "Travelling with my parents and two kids, the two-bedroom garden wing gave us space to gather without feeling crowded. Zero stairs for my mother, spotless Wi-Fi when I needed a call, and genuinely warm hosts.",
        guestName: "Nandini Sengupta",
        origin: "Kolkata, West Bengal",
        suiteStayed: "Mewar Two-Bedroom Haveli Wing",
        staySeason: "December Stay · 5 Nights",
        rating: "4.9 / 5",
      },
    ],
  },
  pricing: {
    heading: "Transparent INR tariffs & retreat packages.",
    intro:
      "Switch between calm midweek stays and weekend retreats. Every direct reservation includes daily breakfast, evening courtyard chai, and zero OTA fees.",
    weekdayLabel: "Weekday Calm (Mon–Thu)",
    weekendLabel: "Weekend Retreat (Fri–Sun)",
    weekdaySubnote: "Includes daily breakfast, evening chai & 7:30 AM heritage walk",
    weekendSubnote: "Adds welcome thali dinner for two & late 1:00 PM Sunday checkout",
    tiers: [
      {
        id: "tier-courtyard",
        roomId: "chuna-courtyard",
        name: "Courtyard Chamber",
        subtitle: "Ideal for solo travellers & couples",
        weekdayInr: 7200,
        weekendRetreatInr: 8400,
        unitLabel: "per night · excl. 12% GST",
        inclusions: [
          "Ground-floor courtyard room (340 sq ft)",
          "Daily Mewari breakfast & evening chai",
          "Heated plunge pool & reading library access",
          "Complimentary dawn Lal Ghat walk",
        ],
        ctaLabel: "Select Courtyard Stay",
      },
      {
        id: "tier-jharokha",
        roomId: "maharana-jharokha",
        name: "Jharokha Suite",
        subtitle: "Our signature heritage suite experience",
        weekdayInr: 13500,
        weekendRetreatInr: 15200,
        unitLabel: "per night · excl. 12% GST",
        highlighted: true,
        badge: "Most Requested",
        inclusions: [
          "Upper wing suite (520 sq ft) with four-poster king",
          "Private verandah tea & brass soaking bath",
          "Daily breakfast, chai & artisan block-print session",
          "10% privilege on stays of 4+ consecutive nights",
        ],
        ctaLabel: "Select Jharokha Suite",
      },
      {
        id: "tier-family",
        roomId: "mewar-family-haveli",
        name: "Family Haveli Wing",
        subtitle: "Two interconnecting suites for 4–6 guests",
        weekdayInr: 16500,
        weekendRetreatInr: 18500,
        unitLabel: "per night · excl. 12% GST",
        inclusions: [
          "Private 840 sq ft two-bedroom garden wing",
          "Private dining verandah & sitting diwan",
          "Complimentary Udaipur airport or rail transfer",
          "Children under 6 stay complimentary",
        ],
        ctaLabel: "Select Family Wing",
      },
    ],
  },
  faqs: {
    heading: "Practical details before you arrive.",
    intro:
      "Clear answers on check-in timings, old-city vehicle access, dietary preferences, and direct family booking policies.",
    items: [
      {
        id: "faq-1",
        question: "How close is Aangan Haveli to Lake Pichola and old-city taxis?",
        answer:
          "We are situated on a quiet pedestrian lane off Lal Ghat, just a two-minute walk from the waterfront steps and Jagdish Temple. Because old-city lanes narrow near the ghat, our caretaker meets your cab or airport Innova at Chandpole / Jagdish Chowk with a luggage cart and walks you straight in.",
      },
      {
        id: "faq-2",
        question: "Are vegetarian, Jain, or vegan home-cooked meals accommodated?",
        answer:
          "Yes. Our family rasoi prepares 100% vegetarian Mewari meals, and with a few hours' notice we gladly cook Satvik / Jain dishes (without onion or garlic) as well as dairy-free breakfast options.",
      },
      {
        id: "faq-3",
        question: "Is the Wi-Fi reliable enough for remote work or extended stays?",
        answer:
          "Every suite and courtyard verandah is covered by dual-band fibre mesh Wi-Fi (150 Mbps+), paired with quiet writing desks and power backup so video calls remain uninterrupted.",
      },
      {
        id: "faq-4",
        question: "How does direct booking and cancellation work?",
        answer:
          "Submitting an availability enquiry here holds zero card charge. Devendra or Kavita confirms suite availability on WhatsApp or email within two hours, and direct bookings enjoy free date modifications up to 7 days prior to check-in.",
      },
      {
        id: "faq-5",
        question: "Do ground-floor rooms suit senior guests with limited mobility?",
        answer:
          "Yes—our Chuna Courtyard Room sits directly off the main ground-floor verandah with step-free entry to the dining colonnade and courtyard seating.",
      },
    ],
  },
  enquiry: {
    heading: "Reserve directly with the family.",
    intro:
      "Share your dates for a prompt availability reply from our host desk—zero platform commissions, with complimentary early check-in whenever suites allow.",
    mealPlans: [
      {
        id: "bb",
        label: "Bed & Mewari Breakfast (Included)",
        surchargePerNightInr: 0,
        note: "Includes daily family breakfast & evening courtyard chai.",
      },
      {
        id: "hb",
        label: "Half-Board (Breakfast + Thali Dinner)",
        surchargePerNightInr: 1800,
        note: "Adds a seasonal 5-course Mewari brass thali dinner for two.",
      },
    ],
    policies: [
      { label: "Check-in / Check-out", value: "1:00 PM / 11:00 AM" },
      { label: "Peak Heritage Season", value: "Oct 1 – Mar 31" },
      { label: "Child Policy", value: "Children under 6 stay free" },
      { label: "Date Changes", value: "Free up to 7 days prior" },
    ],
    seasonalNote:
      "Direct stays of 4 or more nights automatically receive a 10% family privilege on room and meal tariffs.",
    submitLabel: "Confirm Availability Request",
    whatsappDispatchLabel: "Send via WhatsApp",
  },
  contact: {
    addressLines: [
      "42 Lal Ghat Road, Near Jagdish Temple",
      "Old City, Udaipur, Rajasthan 313001, India",
    ],
    phone: "+91 294 242 8194",
    email: "namaste@aanganhaveli.example",
    checkInOut: "Host Desk: 7:00 AM – 10:30 PM IST",
    whatsappNumber: "919829011442",
    whatsappDefaultMessage:
      "Namaste Aangan Haveli! I would like to enquire about suite availability in Udaipur.",
    whatsappButtonLabel: "WhatsApp Host Desk",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Lal+Ghat,+Udaipur,+Rajasthan+313001&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Lal+Ghat,+Udaipur,+Rajasthan+313001",
  },
  footer: {
    heritageNote:
      "Aangan Haveli is an independent, family-custodied heritage homestay. Built in 1894 and restored with slaked lime plaster and aged Burma teak.",
    copyright: "© 2026 Aangan Haveli, Udaipur. All rights reserved.",
    quickLinks: [
      { label: "Suites & Chambers", href: "#rooms" },
      { label: "How Staying Works", href: "#story" },
      { label: "Photographic Gallery", href: "#gallery" },
      { label: "Tariffs & Packages", href: "#pricing" },
      { label: "Availability & Map", href: "#enquiry" },
    ],
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "WhatsApp Concierge", href: "https://wa.me/919829011442" },
    ],
  },
};
