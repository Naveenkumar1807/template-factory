export type DietaryType = "veg" | "non-veg";

export type MenuCourse =
  | "Small Plates"
  | "Wood-Fire & Tandoor"
  | "Regional Mains"
  | "Desserts & Elixirs";

export interface HeroScene {
  id: string;
  code: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ChefSpecial {
  id: string;
  code: string;
  name: string;
  region: string;
  dietary: DietaryType;
  spiceLevel: 1 | 2 | 3;
  priceInr: number;
  description: string;
  pairing: string;
  accent: "terracotta" | "kokum" | "cobalt" | "saffron";
  image: string;
  alt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  course: MenuCourse;
  dietary: DietaryType;
  priceInr: number;
  spiceLevel: 0 | 1 | 2 | 3;
  tags: string[];
  description: string;
  highlight?: boolean;
}

export interface StoryHighlight {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  accent: "terracotta" | "cobalt" | "kokum" | "jade";
  stat: string;
}

export const siteConfig = {
  brand: {
    name: "Zaffran & Clay",
    shortMark: "Z&C",
    tagline: "Modern Indian Coastal & Wood-Fire Dining",
    city: "Indiranagar, Bengaluru",
    chefName: "Chef Aarav Menon",
    established: "Est. 2024",
  },

  seo: {
    title: "Zaffran & Clay | Modern Indian Coastal & Wood-Fire Fine Dining, Bengaluru",
    description:
      "Vibrant Indian coastal curries, charcoal-kissed tandoor plates, and a 7-course tasting room on 100 Feet Road, Indiranagar. Reserve your table or connect on WhatsApp.",
    url: "https://zaffranandclay.example.in",
    ogImage: "/images/hero-saffron-courtyard.jpg",
    keywords: [
      "Indian fine dining Bengaluru",
      "Indiranagar coastal restaurant",
      "wood-fire Indian cuisine",
      "veg and non-veg tasting menu",
      "Zaffran and Clay",
    ],
  },

  /**
   * Theme palette tokens — Chettinad Terracotta & Malabar Saffron.
   * Edit these hex values to re-skin the entire site cleanly in both modes.
   */
  theme: {
    defaultMode: "light" as "light" | "dark",
    light: {
      bgCanvas: "#FBF7F0",
      bgSurface: "#F3ECE0",
      bgCard: "#FFFFFF",
      textPrimary: "#1F1512",
      textMuted: "#6B5850",
      borderColor: "#DFD3C3",
      accentTerracotta: "#D9482B",
      accentSaffron: "#E59A1A",
      accentKokum: "#8B2252",
      accentCobalt: "#1E5B8C",
      accentJade: "#1B7A56",
    },
    dark: {
      bgCanvas: "#120D0B",
      bgSurface: "#1C1411",
      bgCard: "#261B17",
      textPrimary: "#FAF4EB",
      textMuted: "#B8A69C",
      borderColor: "#3A2A24",
      accentTerracotta: "#F26444",
      accentSaffron: "#F5B335",
      accentKokum: "#D44D85",
      accentCobalt: "#4DA3E0",
      accentJade: "#34B883",
    },
  },

  navigation: [
    { label: "Chef's Specials", href: "#specials" },
    { label: "Menu", href: "#menu" },
    { label: "The Kitchen", href: "#story" },
    { label: "Reserve", href: "#reserve" },
    { label: "Visit", href: "#location" },
  ],

  hero: {
    indexLabel: "01 / INDIRANAGAR · WOOD-FIRE & COASTAL KITCHEN",
    headline: "Fire, Saffron & Coastal Spice.",
    subheadline:
      "Seasonal regional plates roasted over glowing tamarind embers, paired with hand-ground coastal curries and botanical zero-proof elixirs.",
    primaryCta: { label: "Reserve a Table", href: "#reserve" },
    secondaryCta: { label: "Browse Veg & Non-Veg Menu", href: "#menu" },
    /**
     * Optional self-hosted MP4/WebM video path (e.g., "/videos/hero.mp4").
     * When empty or unavailable, the interactive 3-scene Culinary Cinema Reel plays automatically.
     */
    videoSrc: "",
    posterImage: "/images/hero-tandoor-ember.jpg",
    scenes: [
      {
        id: "tandoor",
        code: "01",
        label: "Tandoor Ember",
        caption: "Heirloom charcoal hearth at 420°C",
        image: "/images/hero-tandoor-ember.jpg",
        alt: "Glowing clay tandoor oven and copper hearth charring heirloom cauliflower and saffron skewers",
      },
      {
        id: "coastal",
        code: "02",
        label: "Malabar Pour",
        caption: "Stone-ground saffron & roasted chilli curry",
        image: "/images/hero-malabar-curry.jpg",
        alt: "Hammered copper pot pouring saffron Malabar curry beside crisp lacy appam and marigolds",
      },
      {
        id: "courtyard",
        code: "03",
        label: "Saffron Courtyard",
        caption: "Chettinad tile & sunlit teak dining room",
        image: "/images/hero-saffron-courtyard.jpg",
        alt: "Sunlit Indian fine dining courtyard with terracotta plaster walls and cobalt Chettinad tiles",
      },
    ] as HeroScene[],
  },

  specialsSection: {
    indexLabel: "02 / SEASONAL SIGNATURES",
    title: "Chef's Specials",
    subtitle:
      "Four limited-run dishes crafted weekly by Chef Aarav Menon from morning market landings in Mangalore and heirloom farms around Mysuru.",
  },

  chefsSpecials: [
    {
      id: "malabar-tiger-prawns",
      code: "SP—01",
      name: "Tellicherry Seared Tiger Prawns",
      region: "North Malabar Coast",
      dietary: "non-veg",
      spiceLevel: 2,
      priceInr: 1380,
      description:
        "Wild-caught Karwar tiger prawns pan-seared in fresh turmeric butter, finished with aged Goan kokum reduction, crispy curry leaf dust, and charred lime.",
      pairing: "Pairs with Smoked Kokum & Vetiver Tonic",
      accent: "cobalt",
      image: "/images/special-malabar-prawns.jpg",
      alt: "Seared turmeric tiger prawns on cobalt blue ceramic plate with kokum drizzle and curry leaves",
    },
    {
      id: "beetroot-burrata-chaat",
      code: "SP—02",
      name: "Ember-Roasted Ruby Beet & Burrata Chaat",
      region: "Old Delhi × Nilgiris",
      dietary: "veg",
      spiceLevel: 1,
      priceInr: 790,
      description:
        "Slow-charred Nilgiri beets layered with artisanal Malnad burrata, crisp Kashmiri chilli lotus-stem chips, emerald mint emulsion, and jaggery tamarind glaze.",
      pairing: "Pairs with Chilled Gondhoraj Lime Fizz",
      accent: "kokum",
      image: "/images/special-beetroot-chaat.jpg",
      alt: "Roasted ruby beetroot and burrata chaat with lotus stem chips and pomegranate on terracotta stoneware",
    },
    {
      id: "saffron-appam-moilee",
      code: "SP—03",
      name: "Kashmiri Saffron Moilee & Lacy Appam",
      region: "Alleppey Backwaters",
      dietary: "non-veg",
      spiceLevel: 2,
      priceInr: 1240,
      description:
        "Line-caught seer fish simmered tableside in cold-pressed coconut milk, Pampore saffron threads, ginger juliennes, and fermented toddy-style lacy hoppers.",
      pairing: "Pairs with Roasted Cumin & Ginger Shrub",
      accent: "saffron",
      image: "/images/hero-malabar-curry.jpg",
      alt: "Saffron coconut curry poured from hammered copper pot beside lacy appam and marigolds",
    },
    {
      id: "charred-cauliflower-hearth",
      code: "SP—04",
      name: "Heirloom Tandoori Gobhi & Saffron Makhani",
      region: "Awadh Hearth",
      dietary: "veg",
      spiceLevel: 2,
      priceInr: 860,
      description:
        "Tri-colour heirloom cauliflower florets marinated 18 hours in smoked Kashmiri chilli curd, roasted over tamarind coals, served over velvety heirloom tomato makhani.",
      pairing: "Pairs with Cardamom Cold-Brew Spritz",
      accent: "terracotta",
      image: "/images/hero-tandoor-ember.jpg",
      alt: "Charred tri-colour heirloom cauliflower and saffron skewers over glowing clay tandoor embers",
    },
  ] as ChefSpecial[],

  menuSection: {
    indexLabel: "03 / A LA CARTE & TASTING",
    title: "The Dining Menu",
    subtitle:
      "Filter effortlessly between strictly Vegetarian and Non-Vegetarian plates across all four courses, or book our 7-course Chef's Counter tasting.",
    tastingMenu: {
      badge: "7-COURSE CHEF'S TABLE",
      title: "The Monsoon Spice Trail",
      description:
        "Served nightly at 7:30 PM & 9:00 PM at our open-hearth marble counter. Available in dedicated Vegetarian and Coastal Non-Vegetarian progressions.",
      vegPriceInr: 2900,
      nonVegPriceInr: 3400,
      pairingAddOnInr: 1150,
      notes: "100% Jain & gluten-free adaptations prepared with 24-hour notice.",
    },
  },

  menuItems: [
    // Small Plates - Veg
    {
      id: "veg-1",
      name: "Lotus Stem & Raw Mango Tartare",
      course: "Small Plates",
      dietary: "veg",
      priceInr: 540,
      spiceLevel: 1,
      tags: ["Vegan", "Gluten-Free"],
      description: "Crisp nadru coins tossed with Totapuri mango, toasted sesame, and black salt.",
      highlight: true,
    },
    {
      id: "veg-2",
      name: "Truffle-Scented Paneer & Black Garlic Kulcha",
      course: "Small Plates",
      dietary: "veg",
      priceInr: 620,
      spiceLevel: 1,
      tags: ["Signature"],
      description: "Blistered sourdough mini kulchas stuffed with house-churned malai paneer and confit garlic.",
    },
    {
      id: "veg-3",
      name: "Chettinad Jackfruit Croquettes",
      course: "Small Plates",
      dietary: "veg",
      priceInr: 560,
      spiceLevel: 2,
      tags: ["Vegan"],
      description: "Tender young jackfruit spiced with kalpasi stone flower, served with coconut-mint chutney.",
    },
    // Small Plates - Non-Veg
    {
      id: "nv-1",
      name: "Guntur Chilli Crab & Brioche Pav",
      course: "Small Plates",
      dietary: "non-veg",
      priceInr: 890,
      spiceLevel: 3,
      tags: ["Shellfish", "Chef Pick"],
      description: "Hand-picked mud crab folded in roasted red-chilli butter on toasted saffron brioche.",
      highlight: true,
    },
    {
      id: "nv-2",
      name: "Nalli Nihari Tartlet",
      course: "Small Plates",
      dietary: "non-veg",
      priceInr: 840,
      spiceLevel: 2,
      tags: ["Slow-Braised 12h"],
      description: "Flaky buckwheat shells filled with slow-braised lamb shank reduction and pickled shallots.",
    },
    {
      id: "nv-3",
      name: "Coorg Pork Belly Burnt Ends",
      course: "Small Plates",
      dietary: "non-veg",
      priceInr: 820,
      spiceLevel: 2,
      tags: ["Kachampuli Glaze"],
      description: "Crispy pork belly lacquered in dark Kodava vinegar, crushed black pepper, and garlic.",
    },

    // Wood-Fire & Tandoor - Veg
    {
      id: "veg-4",
      name: "Charred Morel & Walnut Seekh",
      course: "Wood-Fire & Tandoor",
      dietary: "veg",
      priceInr: 920,
      spiceLevel: 1,
      tags: ["Himalayan Guchhi", "Gluten-Free"],
      description: "Wild Kashmiri morels and roasted walnuts skewered over white charcoal with saffron labneh.",
      highlight: true,
    },
    {
      id: "veg-5",
      name: "Smoked Kathal & Green Peppercorn Tikka",
      course: "Wood-Fire & Tandoor",
      dietary: "veg",
      priceInr: 740,
      spiceLevel: 2,
      tags: ["Gluten-Free"],
      description: "Clay-oven roasted jackfruit brushed with mustard oil, ajwain, and tender Tellicherry peppercorns.",
    },
    // Wood-Fire & Tandoor - Non-Veg
    {
      id: "nv-4",
      name: "24-Hour Saffron Murgh Malai Roast",
      course: "Wood-Fire & Tandoor",
      dietary: "non-veg",
      priceInr: 960,
      spiceLevel: 1,
      tags: ["Gluten-Free", "Best Seller"],
      description: "Free-range chicken thighs marinated in cashew cream, mace, and Pampore saffron, charred on iron rods.",
      highlight: true,
    },
    {
      id: "nv-5",
      name: "Raipur Smoked Lamb Chops",
      course: "Wood-Fire & Tandoor",
      dietary: "non-veg",
      priceInr: 1490,
      spiceLevel: 2,
      tags: ["Gluten-Free"],
      description: "Double-cut Bannur lamb rack crusted with roasted coriander seed and raw papaya marinade.",
    },

    // Regional Mains - Veg
    {
      id: "veg-6",
      name: "Black Lentil & Smoked Ghee Dal Zaffran",
      course: "Regional Mains",
      dietary: "veg",
      priceInr: 760,
      spiceLevel: 1,
      tags: ["24h Simmered", "Gluten-Free"],
      description: "Whole urad lentils simmered overnight on dying tandoor coals with white butter and fenugreek.",
    },
    {
      id: "veg-7",
      name: "Konkan Cashew & Drumstick Korma",
      course: "Regional Mains",
      dietary: "veg",
      priceInr: 820,
      spiceLevel: 2,
      tags: ["Vegan", "Nut-Rich"],
      description: "Roasted Goa cashew gravy with tender drumstick pods, kokum petals, and steamed red Matta rice.",
    },
    {
      id: "veg-8",
      name: "Truffle Malabar Parotta & Mushroom Pepper Fry",
      course: "Regional Mains",
      dietary: "veg",
      priceInr: 840,
      spiceLevel: 2,
      tags: ["Signature"],
      description: "Flaky hand-tossed layered parotta paired with wild oyster mushrooms tossed in crushed black pepper.",
    },
    // Regional Mains - Non-Veg
    {
      id: "nv-6",
      name: "Chettinad Pepper Duck & Idiappam",
      course: "Regional Mains",
      dietary: "non-veg",
      priceInr: 1420,
      spiceLevel: 3,
      tags: ["Spicy", "Gluten-Free"],
      description: "Crisp-skin duck breast over stone-ground Chettinad spice masala and delicate steamed rice nests.",
    },
    {
      id: "nv-7",
      name: "Awadhi Dum Jackfruit & Mutton Pulao",
      course: "Regional Mains",
      dietary: "non-veg",
      priceInr: 1340,
      spiceLevel: 2,
      tags: ["Served in Clay Handi"],
      description: "Aged Dehraduni basmati sealed in dough pastry with saffron bone broth and tender Bannur mutton.",
    },
    {
      id: "nv-8",
      name: "Mangalorean Kundapur Ghee Roast Chicken",
      course: "Regional Mains",
      dietary: "non-veg",
      priceInr: 1180,
      spiceLevel: 3,
      tags: ["Byadagi Chilli"],
      description: "Fiery yet sweet Byadagi red chilli paste roasted in cultured A2 ghee with crisp neer dosa.",
    },

    // Desserts & Elixirs - Veg
    {
      id: "veg-9",
      name: "Saffron Pistachio Kulfi Mille-Feuille",
      course: "Desserts & Elixirs",
      dietary: "veg",
      priceInr: 520,
      spiceLevel: 0,
      tags: ["Vegetarian", "Contains Nuts"],
      description: "Layered caramelized filo pastry, slow-reduced saffron kulfi, and tangy kokum berry coulis.",
      highlight: true,
    },
    {
      id: "veg-10",
      name: "Filter Kaapi Tiramisu with Jaggery Crisp",
      course: "Desserts & Elixirs",
      dietary: "veg",
      priceInr: 540,
      spiceLevel: 0,
      tags: ["Vegetarian", "Chikmagalur Roast"],
      description: "Chikmagalur peaberry espresso-soaked sponge, cardamom mascarpone, and palm jaggery tuile.",
    },
    {
      id: "veg-11",
      name: "Smoked Kokum, Vetiver & Hibiscus Elixir",
      course: "Desserts & Elixirs",
      dietary: "veg",
      priceInr: 390,
      spiceLevel: 0,
      tags: ["Zero-Proof", "Vegan"],
      description: "Cold-infused Konkan kokum, khus root distillate, and sparkling spring water over hand-cut ice.",
    },
  ] as MenuItem[],

  storySection: {
    indexLabel: "04 / ARCHITECTURE & CRAFT",
    title: "Built Around Fire, Clay & Sunlit Stone",
    subtitle:
      "Every corner of our Indiranagar townhouse pairs tactile Indian craft with contemporary hospitality—from hand-thrown terracotta tableware to a 18-seat tropical courtyard.",
    featureImage: "/images/hero-saffron-courtyard.jpg",
    featureImageAlt: "Zaffran & Clay sunlit courtyard dining room with terracotta walls and Chettinad tiles",
  },

  storyHighlights: [
    {
      code: "01",
      title: "Tamarind Wood Hearth",
      subtitle: "420°C Open Clay & Copper Kitchen",
      description:
        "We roast spices daily on cast-iron tawas and cook over seasoned tamarind wood for subtle fruit-smoke aroma.",
      accent: "terracotta",
      stat: "14 Regional Spices Ground Fresh Every Morning",
    },
    {
      code: "02",
      title: "Zero-Proof Spice Bar",
      subtitle: "House Shrubs, Ferments & Botanicals",
      description:
        "Cold-pressed kokum, Gondhoraj lime, smoked vetiver, and Chikmagalur coffee tonics crafted to match spice heat.",
      accent: "cobalt",
      stat: "9 Botanical Elixirs & Sommelier Wine List",
    },
    {
      code: "03",
      title: "Private Courtyard Gatherings",
      subtitle: "Up to 18 Guests Under Open Sky",
      description:
        "Host milestone dinners, curated chef tastings, or intimate celebrations beneath hand-painted Chettinad arches.",
      accent: "kokum",
      stat: "Custom Bespoke Menus Available via WhatsApp",
    },
  ] as StoryHighlight[],

  reservation: {
    indexLabel: "05 / TABLE RESERVATIONS",
    title: "Book Your Table",
    subtitle:
      "Instant seating request for lunch, prime dinner, or Chef's Counter tasting. Confirm directly on screen or dispatch straight to our maître d' on WhatsApp.",
    timeSlots: [
      "12:30 PM · Lunch",
      "1:45 PM · Lunch",
      "7:00 PM · Early Seating",
      "8:30 PM · Prime Dinner",
      "10:00 PM · Late Supper",
    ],
    partySizes: ["2 Guests", "4 Guests", "6 Guests", "8+ Private Courtyard"],
    seatingZones: [
      { id: "courtyard", label: "Sunlit Courtyard", note: "Open-air terracotta & plants" },
      { id: "counter", label: "Chef's Hearth Counter", note: "Watch the wood-fire plating" },
      { id: "main", label: "Main Dining Room", note: "Candlelit Chettinad room" },
    ],
    dietaryOptions: ["Mixed (Veg & Non-Veg)", "Strictly Vegetarian", "Jain / No Onion-Garlic"],
    policyNote: "Tables are held for 15 minutes. Complimentary valet parking at 100 Feet Road entrance.",
  },

  contact: {
    indexLabel: "06 / LOCATION & HOURS",
    title: "Visit Zaffran & Clay",
    addressLine1: "No. 418, 100 Feet Road, HAL 2nd Stage",
    addressLine2: "Indiranagar, Bengaluru, Karnataka 560038",
    landmark: "600m from Indiranagar Metro Station · Complimentary Valet",
    phoneDisplay: "+91 80 4123 7890",
    phoneHref: "tel:+918041237890",
    email: "reservations@zaffranandclay.example.in",
    hours: [
      { days: "Tue – Thu", time: "12:00 PM – 3:30 PM · 6:30 PM – 11:00 PM" },
      { days: "Fri – Sun", time: "12:00 PM – 4:00 PM · 6:30 PM – 11:45 PM" },
      { days: "Monday", time: "Closed (Spice Roasting & Prep Day)" },
    ],
    whatsapp: {
      /** Digits only with country code (no '+' or spaces) */
      number: "919845012345",
      defaultMessage:
        "Namaste Zaffran & Clay! I would like to enquire about a table reservation in Indiranagar.",
      buttonLabel: "WhatsApp Concierge",
    },
    maps: {
      embedUrl:
        "https://maps.google.com/maps?q=100%20Feet%20Road%20Indiranagar%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed",
      externalUrl: "https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru",
    },
  },

  footer: {
    note: "Crafted with regional Indian ingredients. Sample restaurant template ready for customisation in site.config.ts.",
    copyright: "© 2026 Zaffran & Clay Hospitality Pvt. Ltd.",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "WhatsApp", href: "https://wa.me/919845012345" },
      { label: "Directions", href: "https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru" },
    ],
  },
};
