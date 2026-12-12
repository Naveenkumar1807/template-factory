export type ThemeMode = "dark" | "light";

export interface ThemePalette {
  name: string;
  bgCanvas: string;
  bgSurface: string;
  bgCard: string;
  textPrimary: string;
  textMuted: string;
  borderColor: string;
  accent: string;
  accentHover: string;
  accentText: string;
  accentContrast: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface TrustItem {
  label: string;
  detail: string;
}

export interface HorizontalChapter {
  number: string;
  title: string;
  subtitle: string;
  line1: string;
  line2: string;
  temperature: string;
  image: string;
  imageAlt: string;
}

export type DietaryCategory = "veg" | "non-veg" | "tasting";

export interface DishItem {
  id: string;
  name: string;
  course: string;
  dietary: DietaryCategory;
  spiceNote: string;
  description: string;
  priceRs: number;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  category: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: string;
}

export interface TastingPackage {
  id: string;
  name: string;
  subtitle: string;
  priceRs: number;
  priceUnit: string;
  recommended?: boolean;
  features: string[];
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
    subtitle: string;
    city: string;
    since: string;
  };
  theme: {
    defaultMode: ThemeMode;
    light: ThemePalette;
    dark: ThemePalette;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
    keywords: string[];
    priceRange: string;
    servesCuisine: string[];
  };
  navigation: {
    links: NavLink[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    locationLabel: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
  };
  trustStrip: {
    items: TrustItem[];
    marqueePhrase: string;
  };
  horizontalStory: {
    eyebrow: string;
    heading: string;
    subheading: string;
    chapters: HorizontalChapter[];
  };
  signatureMenu: {
    eyebrow: string;
    heading: string;
    subheading: string;
    dishes: DishItem[];
  };
  process: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: ProcessStep[];
  };
  chefStory: {
    eyebrow: string;
    heading: string;
    chefName: string;
    chefTitle: string;
    quote: string;
    paragraphs: string[];
    signatureNote: string;
    image: string;
    imageAlt: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photos: GalleryPhoto[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    items: TestimonialItem[];
  };
  packages: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: TastingPackage[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    timingsLabel: string;
    timingsValue: string;
    addressLine1: string;
    addressLine2: string;
    cityPin: string;
    // Replace the placeholder phone and WhatsApp numbers below with your own restaurant number before publishing.
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    whatsappFloatLabel: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    timeSlots: string[];
    guestOptions: string[];
    dietaryOptions: string[];
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
    socials: { label: string; href: string }[];
  };
}

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ember-fire-kitchen.vercel.app"
).replace(/\/+$/, "");

export const siteConfig: SiteConfig = {
  brand: {
    name: "EMBER — Cinematic Fire Kitchen",
    shortName: "EMBER",
    subtitle: "Wood-Fired Dining",
    city: "Coimbatore",
    since: "Since 2012",
  },
  theme: {
    defaultMode: "dark",
    light: {
      name: "Stone Hearth",
      bgCanvas: "#F6F2EB",
      bgSurface: "#EDE6DA",
      bgCard: "#FFFFFF",
      textPrimary: "#171411",
      textMuted: "#5C5349",
      borderColor: "#DCD3C5",
      accent: "#D96B27",
      accentHover: "#BF5718",
      accentText: "#B84F13",
      accentContrast: "#0B0A09",
    },
    dark: {
      name: "Charcoal Ember",
      bgCanvas: "#0B0A09",
      bgSurface: "#141210",
      bgCard: "#1C1815",
      textPrimary: "#F5F0E8",
      textMuted: "#ACA399",
      borderColor: "#2D2722",
      accent: "#D96B27",
      accentHover: "#EB7B35",
      accentText: "#EA7F3C",
      accentContrast: "#0B0A09",
    },
  },
  seo: {
    title: "EMBER — Cinematic Fire Kitchen | Wood-Fired Dining in Coimbatore",
    description:
      "Intimate wood-fired gastronomy on Race Course Road, Coimbatore. Open-hearth cuts, slow-smoked Kongunadu spices, seasonal harvests, and chef-led tasting dinners.",
    siteUrl: resolvedSiteUrl,
    ogImage: "/images/hero-ember.jpg",
    keywords: [
      "ember coimbatore restaurant",
      "wood fired kitchen coimbatore",
      "fine dining race course coimbatore",
      "tasting menu restaurant india",
      "open hearth dining tamil nadu",
    ],
    priceRange: "₹₹₹",
    servesCuisine: ["Indian Wood-Fire", "Coastal Indian", "Contemporary Hearth"],
  },
  navigation: {
    links: [
      { label: "Chapters", href: "#chapters" },
      { label: "Menu", href: "#menu" },
      { label: "The Craft", href: "#process" },
      { label: "Gallery", href: "#gallery" },
      { label: "Experiences", href: "#packages" },
    ],
    ctaLabel: "Reserve Table",
    ctaHref: "#reserve",
  },
  hero: {
    locationLabel: "Race Course Road, Coimbatore · Open Daily 12:00 PM – 11:00 PM",
    headline: "Fire. Smoke. Soul.",
    subheadline:
      "An intimate wood-fired dining room where seasoned tamarind embers, coastal harvests, and Nilgiri botanicals meet slow evening theatre.",
    ctaLabel: "Reserve a Table",
    ctaHref: "#reserve",
    secondaryCtaLabel: "Explore the Menu",
    secondaryCtaHref: "#menu",
    image: "/images/hero-ember.jpg",
    imageAlt: "Open wood-fired charcoal pass with glowing embers at EMBER Kitchen Coimbatore",
  },
  trustStrip: {
    items: [
      { label: "Est. 2012", detail: "14 Years on Race Course Road" },
      { label: "100% Hardwood", detail: "Zero Gas or Induction Shortcuts" },
      { label: "480°C Hearth", detail: "Custom-Forged Brick & Cast Iron" },
      { label: "Top 25 Dining", detail: "South India Culinary Guide" },
      { label: "42 Seats", detail: "Intimate Nightly Hearth Service" },
    ],
    marqueePhrase: "Wood Fire · Slow Cooked · Since 2012 · Race Course Coimbatore ·",
  },
  horizontalStory: {
    eyebrow: "Horizontal Tasting Chapters",
    heading: "From living flame to the midnight table",
    subheading:
      "Scroll across five chapters of our fire kitchen—from white-hot tamarind coals to lantern-lit courtyard pours.",
    chapters: [
      {
        number: "01",
        title: "Fire",
        subtitle: "Seasoned Timber & White Ash",
        line1: "Sun-dried tamarind and jackfruit logs burn down into steady 480°C white-hot coals.",
        line2: "Every sear locks in natural marrow and spice oils without gas or induction.",
        temperature: "480°C Coal Bed",
        image: "/images/tandoor-ember.jpg",
        imageAlt: "Glowing hardwood embers inside the brick hearth at EMBER",
      },
      {
        number: "02",
        title: "Smoke",
        subtitle: "Aromatic Bark & Whole Spice",
        line1: "Cinnamon bark, Tellicherry pepper, and curry leaf stems perfume our resting chambers.",
        line2: "Ten hours of gentle smoke build deep umami across slow-braised cuts and roots.",
        temperature: "110°C Smoke Chamber",
        image: "/images/tandoor-platter.jpg",
        imageAlt: "Charred tandoor skewers and smoky spice platters served hot",
      },
      {
        number: "03",
        title: "Harvest",
        subtitle: "Pollachi Farms & Nilgiri Hills",
        line1: "Heirloom Pollachi coconuts, ruby beetroots, and wild mountain herbs arrive at dawn.",
        line2: "Each morning’s farm crate shapes the evening ember glazes and charred greens.",
        temperature: "Dawn Farm Delivery",
        image: "/images/beetroot-chaat.jpg",
        imageAlt: "Ember-roasted beetroot chaat plated with seasonal herbs and crisp grains",
      },
      {
        number: "04",
        title: "Coast",
        subtitle: "Day-Boat Catch Over Coals",
        line1: "Wild-caught tiger prawns and reef fillets brushed with fermented tamarind butter.",
        line2: "High-heat cast iron crisps the shell while keeping the centre sweet and tender.",
        temperature: "340°C Cast Iron",
        image: "/images/malabar-prawns.jpg",
        imageAlt: "Wood-charred Malabar tiger prawns with curry leaf oil and roasted aromatics",
      },
      {
        number: "05",
        title: "Table",
        subtitle: "Courtyard Candlelight & Vinyl",
        line1: "Hand-thrown black pottery, saffron-warmed limestone walls, and unhurried pours.",
        line2: "Built for lingering conversations around the open kitchen glow after dusk.",
        temperature: "7:00 PM – 11:00 PM",
        image: "/images/saffron-courtyard.jpg",
        imageAlt: "Warm candlelit evening dining courtyard at EMBER Coimbatore",
      },
    ],
  },
  signatureMenu: {
    eyebrow: "From the Hearth",
    heading: "Seasonal Fire Menu",
    subheading:
      "Filter by Vegetarian, Non-Vegetarian, or our multi-course Tasting Flights—each dish priced transparently in INR.",
    dishes: [
      {
        id: "beetroot-ember-chaat",
        name: "Ash-Roasted Beetroot & Tamarind Chaat",
        course: "Garden Hearth",
        dietary: "veg",
        spiceNote: "Mild Tang",
        description:
          "Whole heirloom beets buried in white ash for four hours, served with smoked curd mousse, crispy lotus stem, and jaggery-tamarind glaze.",
        priceRs: 680,
        image: "/images/beetroot-chaat.jpg",
        imageAlt: "Ash-roasted beetroot chaat garnished with crisp seeds and micro herbs",
      },
      {
        id: "pollachi-cauliflower-roast",
        name: "Charred Pollachi Cauliflower & Sesame Ash",
        course: "Garden Hearth",
        dietary: "veg",
        spiceNote: "Warm Pepper",
        description:
          "Whole roasted florets lacquered in fermented black-garlic butter, toasted coconut crumble, and cold-pressed sesame dressing.",
        priceRs: 790,
        image: "/images/tandoor-ember.jpg",
        imageAlt: "Open-hearth roasted cauliflower caramelized over glowing coals",
      },
      {
        id: "malabar-pepper-prawns",
        name: "Malabar Black Pepper Tiger Prawns",
        course: "Coastal Ember",
        dietary: "non-veg",
        spiceNote: "Cracked Pepper",
        description:
          "Day-boat prawns seared on cast iron with Tellicherry peppercorns, burnt curry-leaf oil, and kokum shallot reduction.",
        priceRs: 1680,
        image: "/images/malabar-prawns.jpg",
        imageAlt: "Charred Malabar tiger prawns glazed in peppercorn butter",
      },
      {
        id: "charcoal-tandoor-platter",
        name: "Smoked Heritage Lamb & Skewered Platter",
        course: "Hearth Cut",
        dietary: "non-veg",
        spiceNote: "Smoky Heat",
        description:
          "24-hour marinated pasture-raised lamb chops and spiced seekh finished over tamarind wood coals with charred bone-marrow jus.",
        priceRs: 2250,
        image: "/images/tandoor-platter.jpg",
        imageAlt: "Wood-fired lamb platter and spiced skewers fresh off the grill",
      },
      {
        id: "five-course-veg-tasting",
        name: "Five-Course Harvest Fire Flight",
        course: "Tasting Flight",
        dietary: "tasting",
        spiceNote: "Chef Paced",
        description:
          "Our complete vegetarian hearth progression: smoked roots, wild Nilgiri mushroom kulcha, ash-baked squash, and burnt jaggery tart.",
        priceRs: 2850,
        image: "/images/saffron-courtyard.jpg",
        imageAlt: "Courtyard tasting dinner presentation with candlelit ceramic plates",
      },
      {
        id: "seven-course-hearth-tasting",
        name: "Seven-Course Chef’s Wood-Fire Flight",
        course: "Tasting Flight",
        dietary: "tasting",
        spiceNote: "Full Progression",
        description:
          "An unhurried two-hour tasting journey spanning coastal embers, smoked dry-aged cuts, handmade saffron grain, and smoked cacao.",
        priceRs: 3850,
        image: "/images/hero-ember.jpg",
        imageAlt: "Chef's open wood-fired pass preparing the seven-course tasting flight",
      },
    ],
  },
  process: {
    eyebrow: "The Fire Kitchen Method",
    heading: "Four disciplined stages behind every plate",
    subheading:
      "Without thermostats or gas valves, our kitchen reads heat through timber density, ash colour, and aroma.",
    steps: [
      {
        number: "01",
        title: "Timber Seasoning",
        duration: "90 Days Sun-Cured",
        description:
          "Local tamarind, jackfruit, and coconut shell logs are air-cured in our courtyard racks so smoke stays clean and sweet.",
      },
      {
        number: "02",
        title: "The Coal Bed",
        duration: "480°C White Ash",
        description:
          "Fires are lit at 9:00 AM daily, burning raw flame down into dense, radiant white-ash beds before lunch service opens.",
      },
      {
        number: "03",
        title: "Spice Smoke",
        duration: "Slow Chamber Rest",
        description:
          "Cinnamon bark, crushed pepper husks, and curry leaves are scattered on cooling embers to gently perfume resting cuts and roots.",
      },
      {
        number: "04",
        title: "Hearth Finish",
        duration: "Seconds Before Service",
        description:
          "Dishes hit heavy seasoned cast iron for a final caramelised crust and arrive sizzling directly at your table.",
      },
    ],
  },
  chefStory: {
    eyebrow: "The Hearth Master",
    heading: "Cooking by sound, scent, and ash.",
    chefName: "Chef Vikramaditya Natarajan",
    chefTitle: "Chef-Patron & Wood-Fire Architect",
    quote:
      "A gas dial gives you numbers. Hardwood gives you memory—every crackle tells you when the cut is ready to rest.",
    paragraphs: [
      "Born in Coimbatore and trained across open-fire kitchens in Kyoto and the Basque coast, Chef Vikramaditya returned home in 2012 to build EMBER around a single custom-forged brick hearth.",
      "Rather than masking Tamil Nadu produce beneath heavy cream sauces, his kitchen pairs Pollachi wood charcoal, Nilgiri wild herbs, and patient dry-aging rooms so smoke acts as the quietest seasoning on the plate.",
    ],
    signatureNote: "14 Years of Open-Hearth Craft · Race Course Road, Coimbatore",
    image: "/images/tandoor-ember.jpg",
    imageAlt: "Glowing fire hearth crafted for open-flame cooking at EMBER",
  },
  gallery: {
    eyebrow: "Inside the Dining Room",
    heading: "After Dusk at EMBER",
    subheading: "Select any frame to inspect full-screen with keyboard or touch navigation.",
    photos: [
      {
        id: "g1",
        caption: "The Open Charcoal Pass",
        category: "Fire Kitchen",
        image: "/images/hero-ember.jpg",
        imageAlt: "Chefs tending dishes over the glowing open charcoal pass",
      },
      {
        id: "g2",
        caption: "Lantern-Lit Courtyard",
        category: "Dining Room",
        image: "/images/saffron-courtyard.jpg",
        imageAlt: "Warm stone courtyard dining tables lit by lanterns at night",
      },
      {
        id: "g3",
        caption: "Malabar Pepper Prawns",
        category: "Coastal Catch",
        image: "/images/malabar-prawns.jpg",
        imageAlt: "Seared tiger prawns finished with crushed peppercorns",
      },
      {
        id: "g4",
        caption: "Heritage Tandoor Platter",
        category: "Hearth Cuts",
        image: "/images/tandoor-platter.jpg",
        imageAlt: "Shared platter of wood-charred skewers and flatbreads",
      },
      {
        id: "g5",
        caption: "Ash-Roasted Beetroot",
        category: "Garden Fire",
        image: "/images/beetroot-chaat.jpg",
        imageAlt: "Vibrant ruby beetroot chaat plated over dark stoneware",
      },
      {
        id: "g6",
        caption: "480°C Tamarind Coals",
        category: "The Hearth",
        image: "/images/tandoor-ember.jpg",
        imageAlt: "Close view of white-hot hardwood coals inside the brick kiln",
      },
    ],
  },
  testimonials: {
    eyebrow: "Guest Notes",
    heading: "Words from the dining room",
    items: [
      {
        id: "t1",
        quote:
          "Sitting at the four-seat hearth counter watching tamarind logs turn into seared coastal prawns is pure theatre. Easily the most memorable dinner in Coimbatore.",
        author: "Ananya Krishnamurthy",
        context: "Architect · Bengaluru",
        rating: "5.0 / 5 · Chef's Counter",
      },
      {
        id: "t2",
        quote:
          "The ash-roasted beetroot chaat alone made our anniversary trip worthwhile. Smoke is used with such restraint—every Nilgiri herb still shines cleanly.",
        author: "Rohan & Kavya Subramanian",
        context: "Anniversary Tasting · Chennai",
        rating: "5.0 / 5 · 7-Course Flight",
      },
      {
        id: "t3",
        quote:
          "We booked the private courtyard table for twelve visiting partners from Kochi. Impeccable pacing, zero-proof smoked tamarind pairings, and warm hospitality.",
        author: "Siddharth Menon",
        context: "Private Courtyard Host · Kochi",
        rating: "5.0 / 5 · Private Dining",
      },
    ],
  },
  packages: {
    eyebrow: "Dining Experiences",
    heading: "Choose your pace by the fire",
    subheading:
      "Every tier includes freshly baked hearth sourdough, smoked cultured butter, and curated zero-proof or cellar pairing options.",
    items: [
      {
        id: "a-la-carte",
        name: "Courtyard A La Carte",
        subtitle: "Flexible evening or lunch plates",
        priceRs: 2200,
        priceUnit: "approx. per guest",
        features: [
          "Reserved stone-courtyard or indoor booth seating",
          "Full Vegetarian & Non-Vegetarian hearth menu access",
          "Complimentary warm hearth flatbread & smoked butter",
          "Ideal for relaxed lunches & small sharing tables",
        ],
        ctaLabel: "Reserve Courtyard Table",
      },
      {
        id: "chefs-fire-tasting",
        name: "Chef’s 7-Course Fire Tasting",
        subtitle: "Our signature guided hearth progression",
        priceRs: 3850,
        priceUnit: "per guest",
        recommended: true,
        features: [
          "Priority seating facing the live open charcoal pass",
          "Seven sequential plates spanning Garden, Coast & Hearth",
          "Available in full Vegetarian, Pescatarian, or Classic cuts",
          "Optional smoked botanical zero-proof pairing (+Rs. 1,100)",
        ],
        ctaLabel: "Book Tasting Flight",
      },
      {
        id: "private-cellar",
        name: "Private Courtyard Feast",
        subtitle: "Dedicated chef & sommelier for 8–16 guests",
        priceRs: 5400,
        priceUnit: "per guest",
        features: [
          "Exclusive lantern-lit alcove with dedicated fire team",
          "Bespoke family-style roasts & whole-fish hearth centrepieces",
          "Custom printed keepsake menus for milestones & teams",
          "Curated pairing flight & celebration burnt-jaggery finale",
        ],
        ctaLabel: "Enquire for Private Group",
      },
    ],
  },
  faq: {
    eyebrow: "Planning Your Visit",
    heading: "Frequently asked questions",
    subheading: "Everything helpful to know before pulling up a chair by the embers.",
    items: [
      {
        id: "faq-1",
        question: "Do you offer full vegetarian and Jain-friendly tasting options?",
        answer:
          "Yes. Half of our fire menu is plant-forward, and our 5-Course Harvest Fire Flight is 100% vegetarian. With 24 hours’ notice in the reservation form, our kitchen prepares dedicated Jain-friendly plates cooked on separate cast-iron pans.",
      },
      {
        id: "faq-2",
        question: "How far in advance should we book the Chef’s Counter or weekend dinner?",
        answer:
          "For Friday–Sunday dinner (7:00 PM – 10:30 PM) and the 6-seat Chef’s Fire Counter, we recommend reserving 3 to 5 days ahead. Lunch tables (12:00 PM – 3:00 PM) are often available on the same day via WhatsApp.",
      },
      {
        id: "faq-3",
        question: "Is valet parking available on Race Course Road?",
        answer:
          "Complimentary valet parking is stationed right outside our Thomas Park courtyard gate for both lunch and dinner service from 12:00 PM to 11:30 PM.",
      },
      {
        id: "faq-4",
        question: "Can we host private dinners or corporate tastings?",
        answer:
          "Yes. Our Private Courtyard alcove seats 8 to 16 guests around a bespoke family-style wood-fired feast. Select the Private Courtyard Feast experience below and our concierge will confirm custom menu details on WhatsApp.",
      },
      {
        id: "faq-5",
        question: "Are zero-proof botanical pairings available alongside the tasting menu?",
        answer:
          "Absolutely. Our bar crafts smoked kokum shrub, charred pineapple tepache, and roasted Nilgiri oolong infusions designed specifically to complement wood-fired dishes.",
      },
    ],
  },
  contact: {
    eyebrow: "Table Reservations",
    heading: "Pull up a chair by the embers",
    subheading:
      "Validate your preferred seating below to generate an instant booking reference and send your request directly to our Coimbatore concierge.",
    timingsLabel: "Daily Service",
    timingsValue: "Lunch & Dinner · 12:00 PM – 11:00 PM",
    addressLine1: "42, Thomas Park, Race Course Road",
    addressLine2: "Near Cosmopolitan Club",
    cityPin: "Coimbatore, Tamil Nadu 641018",
    // Replace the placeholder phone and WhatsApp numbers below with your own restaurant number before publishing.
    phoneDisplay: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    email: "reservations@emberkitchen.example",
    whatsappNumber: "910000000000",
    whatsappDefaultMessage:
      "Hello EMBER Coimbatore! I would like to reserve a table.",
    whatsappFloatLabel: "Reserve on WhatsApp",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Race+Course+Road+Coimbatore&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Race+Course+Road+Coimbatore",
    timeSlots: ["12:30 PM", "2:00 PM", "7:00 PM", "8:30 PM", "9:45 PM"],
    guestOptions: ["2 Guests", "4 Guests", "6 Guests", "Chef's Counter (2–4)", "Private Courtyard (8+)"],
    dietaryOptions: ["No Preference", "Vegetarian Only", "Jain Friendly", "Seafood & Hearth"],
  },
  footer: {
    tagline: "Wood Fire · Slow Cooked · Since 2012 · Race Course, Coimbatore",
    copyrightOwner: "EMBER — Cinematic Fire Kitchen",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "WhatsApp Concierge", href: "https://wa.me/910000000000" },
      {
        label: "Google Maps",
        href: "https://www.google.com/maps/search/?api=1&query=Race+Course+Road+Coimbatore",
      },
    ],
  },
};
