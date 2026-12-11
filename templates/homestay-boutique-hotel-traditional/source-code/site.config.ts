export type RoomCategory = "Courtyard Rooms" | "Jharokha Suites" | "Family Haveli";
export type GalleryCategory = "All" | "Architecture" | "Suites" | "Courtyard" | "Dining";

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
  featured?: boolean;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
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

export interface AmenityGroup {
  code: string;
  title: string;
  subtitle: string;
  items: {
    icon: string;
    name: string;
    note: string;
  }[];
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

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    monogram: string;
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
    chapterMark: string;
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    plateCaption: string;
    architecturalNote: string;
  };
  story: {
    sectionCode: string;
    heading: string;
    intro: string;
    quote: string;
    quoteAuthor: string;
    chapters: StoryChapter[];
  };
  rooms: {
    sectionCode: string;
    heading: string;
    intro: string;
    categories: ("All" | RoomCategory)[];
    currencySymbol: string;
    taxNote: string;
    selectCta: string;
    items: RoomItem[];
  };
  amenities: {
    sectionCode: string;
    heading: string;
    intro: string;
    groups: AmenityGroup[];
  };
  gallery: {
    sectionCode: string;
    heading: string;
    intro: string;
    categories: GalleryCategory[];
    items: GalleryItem[];
  };
  enquiry: {
    sectionCode: string;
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
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Aangan Haveli",
    shortName: "Aangan",
    monogram: "आ",
    established: "Est. 1894",
    locationLabel: "Lal Ghat · Udaipur",
    tagline: "Restored 19th-century Mewar residence on the quiet eastern shore of Lake Pichola.",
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
    ogImage: "/images/courtyard-hero.svg",
    locale: "en_IN",
    priceRange: "₹6,800 – ₹16,500",
  },
  navigation: {
    links: [
      { label: "Heritage", href: "#story" },
      { label: "Suites", href: "#rooms" },
      { label: "Amenities", href: "#amenities" },
      { label: "Gallery", href: "#gallery" },
      { label: "Availability", href: "#enquiry" },
    ],
    ctaLabel: "Check Dates",
  },
  hero: {
    chapterMark: "01 · LAL GHAT, UDAIPUR · RESTORED 1894",
    headline: "Quiet mornings around a carved sandstone courtyard.",
    lead: "Eight lime-plastered suites tucked inside a family-run Mewar residence, two minutes on foot from the steps of Lake Pichola.",
    primaryCta: "Enquire Availability",
    secondaryCta: "Explore Suites",
    image: "/images/courtyard-hero.svg",
    imageAlt:
      "Sunlit sandstone arches, central lotus water basin with marigold petals, and hanging brass lanterns inside Aangan Haveli courtyard",
    plateCaption: "Central Chowk · Morning Light",
    architecturalNote: "Hand-slaked chuna plaster, Banswara sandstone arches, and Burma teak joinery.",
  },
  story: {
    sectionCode: "I · THE HOUSE",
    heading: "Built for slow seasons, kept by three generations.",
    intro:
      "Originally raised in 1894 by the Rathore-Mehta household as a winter town residence, Aangan Haveli opens eight restored chambers to travellers seeking calm craftsmanship over hotel bustle.",
    quote:
      "Every threshold keeps the courtyard breeze moving—chilled by water in the central kund and shaded by overhanging sandstone chhajjas.",
    quoteAuthor: "Devendra & Kavita Mehta, Resident Hosts",
    chapters: [
      {
        index: "01",
        label: "The Central Chowk",
        title: "Sunlit sandstone arches & the lotus kund.",
        body: "Days begin with sparrows on the upper jali balustrade and fresh marigold blossoms floated across the central stone water basin. Traditional lime-plaster walls breathe naturally, keeping interiors cool even in April.",
        detail: "Complimentary kulhad masala chai served in the courtyard from 7:00 AM.",
        image: "/images/courtyard-hero.svg",
        imageAlt: "Traditional Mewar courtyard with cusped sandstone arches and lotus basin",
      },
      {
        index: "02",
        label: "The Rooftop Chhatri",
        title: "Lantern-lit dinners facing Lake Pichola.",
        body: "As dusk settles behind the Aravalli ridge, the upper verandah glows with clay diyas and hammered brass lanterns. Our family kitchen prepares slow-simmered Mewari thalis using heirloom recipes and organic farm produce.",
        detail: "Private verandah seating reserved daily for resident guests.",
        image: "/images/verandah-dining.svg",
        imageAlt: "Rooftop sandstone verandah at dusk with brass thali dinner and diyas",
      },
      {
        index: "03",
        label: "Morning Kitchen Rituals",
        title: "Freshly ground spices, hand-poured chai.",
        body: "Before Udaipur’s old lanes stir, our kitchen brews Assam leaf tea with crushed green cardamom, ginger, and jaggery, served alongside hot methi theplas, poha, and seasonal orchard fruit.",
        detail: "100% vegetarian & home-style Jain options prepared on request.",
        image: "/images/kitchen-chai.svg",
        imageAlt: "Hammered brass tea tray with clay kulhads and marigold petals",
      },
    ],
  },
  rooms: {
    sectionCode: "II · CHAMBERS & SUITES",
    heading: "Eight individually restored rooms across two wings.",
    intro:
      "No two chambers share a floor plan. Each room is dressed in hand-block-printed Jodhpur indigo cottons, woven Kota dhurries, and solid Burma teak furniture.",
    categories: ["All", "Courtyard Rooms", "Jharokha Suites", "Family Haveli"],
    currencySymbol: "₹",
    taxNote: "Tariff includes morning Mewari breakfast & evening chai. Applicable 12% GST extra.",
    selectCta: "Enquire This Room",
    items: [
      {
        id: "maharana-jharokha",
        name: "Maharana Jharokha Suite",
        category: "Jharokha Suites",
        wing: "Upper Lake Wing",
        areaSqFt: "520 sq ft",
        occupancy: "2 Adults + 1 Child",
        bedType: "Teak Four-Poster King",
        view: "Lake Pichola & Aravalli Ridge",
        ratePerNightInr: 13500,
        featured: true,
        summary:
          "Our corner heritage suite anchored by a cantilevered carved sandstone jharokha window-seat overlooking the water, paired with a private dressing alcove and copper soaking tub.",
        highlights: [
          "Carved stone jharokha bay window with bolster cushions",
          "Hand-block-printed Jodhpur indigo canopy linens",
          "Deep brass-accented bathing chamber with rain shower",
          "Private verandah tea service at sunrise",
        ],
        image: "/images/suite-jharokha.svg",
        imageAlt: "Maharana Jharokha Suite with teak four-poster bed and lake view bay window",
      },
      {
        id: "chuna-courtyard",
        name: "Chuna Courtyard Room",
        category: "Courtyard Rooms",
        wing: "Ground Chowk",
        areaSqFt: "340 sq ft",
        occupancy: "2 Adults",
        bedType: "Queen Teakwood",
        view: "Lotus Kund Courtyard",
        ratePerNightInr: 7200,
        summary:
          "Step directly through carved teak shutters onto the cool limestone verandah of the central courtyard. Quiet, shaded, and ideal for solo writers or couples.",
        highlights: [
          "Step-out arched doors onto the central courtyard",
          "Woven Kota cotton dhurrie & cane reading chairs",
          "Quiet ground-level access (no stairs)",
        ],
        image: "/images/suite-courtyard.svg",
        imageAlt: "Chuna Courtyard Room with arched French shutters and cane chairs",
      },
      {
        id: "neem-plunge-suite",
        name: "Neem Plunge Pavilion",
        category: "Jharokha Suites",
        wing: "Garden Wing",
        areaSqFt: "460 sq ft",
        occupancy: "2 Adults",
        bedType: "Heritage King",
        view: "Private Plunge Courtyard",
        ratePerNightInr: 11200,
        summary:
          "Tucked behind a bougainvillea-draped sandstone colonnade with direct access to the recessed plunge courtyard and shaded afternoon daybeds.",
        highlights: [
          "Direct colonnade access to the sandstone plunge pool",
          "Shaded daybeds & outdoor reading verandah",
          "Artisanal vetiver & rose bath apothecary",
        ],
        image: "/images/plunge-pavilion.svg",
        imageAlt: "Sandstone plunge courtyard surrounded by bougainvillea and daybeds",
      },
      {
        id: "mewar-family-haveli",
        name: "Mewar Two-Bedroom Haveli Wing",
        category: "Family Haveli",
        wing: "Private Second Floor",
        areaSqFt: "840 sq ft",
        occupancy: "4 Adults + 2 Children",
        bedType: "1 King + 2 Twin Beds",
        view: "Courtyard & Old City Rooftops",
        ratePerNightInr: 16500,
        summary:
          "Two interconnecting lime-plaster bedrooms joined by a private sitting diwan and sunset terrace—crafted for multi-generational families travelling together.",
        highlights: [
          "Interconnecting suites with private sitting diwan",
          "Dedicated rooftop balcony for family thali dinners",
          "Complimentary airport or railway station transfer",
        ],
        image: "/images/verandah-dining.svg",
        imageAlt: "Private rooftop terrace suite dining overlooking twilight Lake Pichola",
      },
      {
        id: "kundan-alcove",
        name: "Kundan Alcove Chamber",
        category: "Courtyard Rooms",
        wing: "Mezzanine Gallery",
        areaSqFt: "310 sq ft",
        occupancy: "2 Adults",
        bedType: "Queen Bed",
        view: "Upper Jali Gallery",
        ratePerNightInr: 6800,
        summary:
          "Intimate mezzanine chamber framed by traditional wall niches (aalas), brass bedside sconces, and views across the upper sandstone colonnade.",
        highlights: [
          "Hand-painted botanical wall niches",
          "Crisp organic cotton bedding & quiet mezzanine perch",
          "Writing desk facing the morning light",
        ],
        image: "/images/kitchen-chai.svg",
        imageAlt: "Sunlit sandstone sill with morning masala chai tray inside alcove chamber",
      },
    ],
  },
  amenities: {
    sectionCode: "III · SLOW LIVING & AMENITIES",
    heading: "Thoughtful comforts, never hurried.",
    intro:
      "Every stay includes personal host concierge care, home-style Mewari hospitality, and seamless modern essentials tucked discreetly behind heritage walls.",
    groups: [
      {
        code: "01",
        title: "Hospitality & Kitchen",
        subtitle: "Prepared fresh in our family rasoi",
        items: [
          {
            icon: "Utensils",
            name: "Home-Cooked Mewari Breakfast",
            note: "Included daily — seasonal fruits, stuffed parathas, poha & freshly brewed chai.",
          },
          {
            icon: "Coffee",
            name: "Evening Courtyard Chai & Pakoras",
            note: "Complimentary at 5:30 PM beside the lotus basin.",
          },
          {
            icon: "Flame",
            name: "Candlelit Rooftop Thali Dinner",
            note: "Pre-booked regional vegetarian thali served on hammered brass.",
          },
          {
            icon: "ShieldCheck",
            name: "RO-Filtered Glass Water Bottles",
            note: "Zero single-use plastic across all suites and dining spaces.",
          },
        ],
      },
      {
        code: "02",
        title: "Courtyard & Wellness",
        subtitle: "Spaces built for unhurried rest",
        items: [
          {
            icon: "Waves",
            name: "Heated Sandstone Plunge Pool",
            note: "Open 7:00 AM – 8:00 PM amidst shaded bougainvillea.",
          },
          {
            icon: "BookOpen",
            name: "Verandah Reading Library",
            note: "Curated books on Rajasthani architecture, textiles & Indian travel.",
          },
          {
            icon: "Wifi",
            name: "High-Speed Fibre Wi-Fi",
            note: "Seamless mesh coverage in every suite for remote work stays.",
          },
          {
            icon: "Wind",
            name: "Silent Split AC & Heritage Fans",
            note: "Individually climate-controlled rooms with natural cross-ventilation.",
          },
        ],
      },
      {
        code: "03",
        title: "Experiences & Transfers",
        subtitle: "Guided by local Udaipur storytellers",
        items: [
          {
            icon: "Compass",
            name: "Dawn Old-City Heritage Walk",
            note: "Private 90-minute walk through spice bazaars, ghats & stepwells.",
          },
          {
            icon: "Car",
            name: "Udaipur Airport & Rail Pickups",
            note: "Chauffeur-driven Innova Crysta transfers arranged on request.",
          },
          {
            icon: "Sparkles",
            name: "Miniature Painting & Block Print",
            note: "Afternoon courtyard workshops with master Udaipur artisans.",
          },
          {
            icon: "Clock",
            name: "24-Hour Resident Caretaker",
            note: "On-site family hosts and night guard for complete peace of mind.",
          },
        ],
      },
    ],
  },
  gallery: {
    sectionCode: "IV · PHOTOGRAPHIC ARCHIVE",
    heading: "Light, lime plaster, and quiet water.",
    intro:
      "Glimpses across the courtyard, suites, plunge pavilion, and twilight rooftop verandah. Click any plate to inspect full screen.",
    categories: ["All", "Architecture", "Suites", "Courtyard", "Dining"],
    items: [
      {
        id: "gal-1",
        title: "Central Chowk Morning Shadows",
        category: "Architecture",
        caption: "Sunbeams crossing the Banswara sandstone arches and lotus kund at 8:00 AM.",
        span: "wide",
        image: "/images/courtyard-hero.svg",
        imageAlt: "Sunlit Mewar courtyard with sandstone arches and water basin",
      },
      {
        id: "gal-2",
        title: "Maharana Jharokha Canopy",
        category: "Suites",
        caption: "Hand-block-printed Jodhpur indigo cottons facing Lake Pichola.",
        span: "tall",
        image: "/images/suite-jharokha.svg",
        imageAlt: "Four-poster teak bed and sandstone jharokha window overlooking the lake",
      },
      {
        id: "gal-3",
        title: "Pichola Twilight Thali",
        category: "Dining",
        caption: "Brass thalis and clay diyas laid along the rooftop parapet at dusk.",
        span: "standard",
        image: "/images/verandah-dining.svg",
        imageAlt: "Rooftop twilight verandah table with brass thali dinner and lake view",
      },
      {
        id: "gal-4",
        title: "Neem Plunge Colonnade",
        category: "Courtyard",
        caption: "Hand-cut sandstone plunge pool bordered by terracotta bougainvillea.",
        span: "standard",
        image: "/images/plunge-pavilion.svg",
        imageAlt: "Recessed sandstone plunge pool in shaded heritage courtyard",
      },
      {
        id: "gal-5",
        title: "Ground Courtyard Shutters",
        category: "Suites",
        caption: "Teakwood French shutters opening straight onto the quiet garden court.",
        span: "standard",
        image: "/images/suite-courtyard.svg",
        imageAlt: "Ground floor heritage room with woven dhurrie and cane chairs",
      },
      {
        id: "gal-6",
        title: "Kulhad Masala Chai Ritual",
        category: "Dining",
        caption: "Hammered brass kettle service at daybreak on the sandstone sill.",
        span: "wide",
        image: "/images/kitchen-chai.svg",
        imageAlt: "Hammered brass tea tray with clay kulhad cups and marigold flowers",
      },
    ],
  },
  enquiry: {
    sectionCode: "V · AVAILABILITY & ENQUIRY",
    heading: "Reserve directly with the family.",
    intro:
      "Send your preferred dates for an instant availability reply from our host desk—no OTA commissions, and complimentary early check-in whenever suites allow.",
    mealPlans: [
      {
        id: "bb",
        label: "Bed & Mewari Breakfast (Included)",
        surchargePerNightInr: 0,
        note: "Includes daily family breakfast & evening courtyard chai.",
      },
      {
        id: "hb",
        label: "Half-Board (Breakfast + Rooftop Thali Dinner)",
        surchargePerNightInr: 1800,
        note: "Adds a seasonal 5-course Mewari brass thali dinner for two.",
      },
    ],
    policies: [
      { label: "Check-in / Check-out", value: "1:00 PM / 11:00 AM" },
      { label: "Peak Heritage Season", value: "Oct 1 – Mar 31" },
      { label: "Child Policy", value: "Children under 6 stay complimentary" },
      { label: "Cancellation", value: "Free date change up to 7 days prior" },
    ],
    seasonalNote:
      "Direct bookings receive guaranteed ground-floor preference on request and 10% off extended 4+ night stays.",
    submitLabel: "Generate Availability Enquiry",
    whatsappDispatchLabel: "Send Enquiry on WhatsApp",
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
      "Aangan Haveli is an independent, family-custodied heritage homestay. Built in 1894, restored with lime plaster and local Banswara stone.",
    copyright: "© 2026 Aangan Haveli, Udaipur. All rights reserved.",
    quickLinks: [
      { label: "Heritage Story", href: "#story" },
      { label: "Suites & Tariffs", href: "#rooms" },
      { label: "Amenities", href: "#amenities" },
      { label: "Gallery", href: "#gallery" },
      { label: "Enquire Dates", href: "#enquiry" },
    ],
  },
};
