export type DietaryType = "veg" | "non-veg";

export type MenuCourse =
  | "Small Plates"
  | "Wood-Fire & Tandoor"
  | "Regional Mains"
  | "Desserts & Elixirs";

export interface HeroScene {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export interface TrustAward {
  id: string;
  source: string;
  metric: string;
  detail: string;
}

export interface ChefSpecial {
  id: string;
  name: string;
  region: string;
  dietary: DietaryType;
  spiceLevel: 1 | 2 | 3;
  priceInr: number;
  description: string;
  pairing: string;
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

export interface TastingCourse {
  courseNumber: number;
  title: string;
  vegDish: string;
  nonVegDish: string;
  note: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  occasion: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  subtitle: string;
  recommended?: boolean;
  vegPriceInr: number;
  coastalPriceInr: number;
  priceUnit: string;
  vegSummary: string;
  coastalSummary: string;
  features: string[];
  prefillDietary: string;
  prefillZone: string;
  prefillPartySize: string;
  prefillNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
   * Unified Kashmiri Terracotta & Limestone / Peppercorn theme tokens.
   * Edit these hex values to re-skin both Light Courtyard and Candlelit Dark modes.
   */
  theme: {
    defaultMode: "light" as "light" | "dark",
    light: {
      bgCanvas: "#FBF7F0",
      bgSurface: "#F3ECE0",
      bgCard: "#FFFFFF",
      textPrimary: "#1F1512",
      textMuted: "#6B5850",
      borderColor: "#E4D8C8",
      accent: "#D9482B",
      accentHover: "#B8371D",
      accentSoft: "#FCECE8",
      dietaryVeg: "#1B7A56",
    },
    dark: {
      bgCanvas: "#120D0B",
      bgSurface: "#1C1411",
      bgCard: "#261B17",
      textPrimary: "#FAF4EB",
      textMuted: "#B8A69C",
      borderColor: "#3A2A24",
      accent: "#EE6D52",
      accentHover: "#F5866E",
      accentSoft: "#351C16",
      dietaryVeg: "#34B883",
    },
  },

  navigation: [
    { label: "Specials", href: "#specials" },
    { label: "Menu", href: "#menu" },
    { label: "Craft", href: "#process" },
    { label: "Gallery", href: "#gallery" },
    { label: "Tasting", href: "#pricing" },
  ],

  hero: {
    headline: "Fire, Saffron & Coastal Spice.",
    subheadline:
      "Seasonal regional plates roasted over glowing tamarind embers, paired with stone-ground coastal curries and botanical zero-proof elixirs in Indiranagar.",
    primaryCta: { label: "Reserve a Table", href: "#reserve" },
    secondaryCta: { label: "Explore the Menu", href: "#menu" },
    /**
     * Optional self-hosted MP4/WebM video path (e.g., "/videos/hero.mp4").
     * When empty or unavailable, the interactive 3-scene Culinary Cinema Reel plays automatically.
     */
    videoSrc: "",
    posterImage: "/images/hero-tandoor-ember.jpg",
    scenes: [
      {
        id: "tandoor",
        label: "Tandoor Ember",
        caption: "Heirloom clay hearth fired with seasoned tamarind wood at 420°C",
        image: "/images/hero-tandoor-ember.jpg",
        alt: "Glowing clay tandoor oven and copper hearth charring heirloom cauliflower and saffron skewers",
      },
      {
        id: "coastal",
        label: "Malabar Pour",
        caption: "Stone-ground Pampore saffron and roasted chilli curry poured tableside",
        image: "/images/hero-malabar-curry.jpg",
        alt: "Hammered copper pot pouring saffron Malabar curry beside crisp lacy appam and marigolds",
      },
      {
        id: "courtyard",
        label: "Sunlit Courtyard",
        caption: "Hand-plastered terracotta dining room on 100 Feet Road",
        image: "/images/hero-saffron-courtyard.jpg",
        alt: "Sunlit Indian fine dining courtyard with terracotta plaster walls and patterned heritage tiles",
      },
    ] as HeroScene[],
  },

  trustStrip: [
    {
      id: "cnt",
      source: "Condé Nast Traveller India",
      metric: "Top 50 Restaurants",
      detail: "Bengaluru Editors' Pick 2025",
    },
    {
      id: "times",
      source: "Times Food & Nightlife",
      metric: "Best Modern Coastal",
      detail: "Critic's Choice · Indiranagar",
    },
    {
      id: "rating",
      source: "Verified Guest Ratings",
      metric: "4.9 / 5 Stars",
      detail: "Across 1,420+ evening seatings",
    },
    {
      id: "sourcing",
      source: "Direct Spice & Coast Guild",
      metric: "14 Estates & Boats",
      detail: "Daily Karwar & Mysuru harvests",
    },
  ] as TrustAward[],

  specialsSection: {
    title: "Chef's Specials",
    subtitle:
      "Four limited-run signatures crafted weekly by Chef Aarav Menon from morning landings in Karwar and heirloom harvests around Mysuru.",
  },

  chefsSpecials: [
    {
      id: "malabar-tiger-prawns",
      name: "Tellicherry Seared Tiger Prawns",
      region: "North Malabar Coast",
      dietary: "non-veg",
      spiceLevel: 2,
      priceInr: 1380,
      description:
        "Wild-caught Karwar tiger prawns pan-seared in fresh turmeric butter, finished with aged Goan kokum reduction, crispy curry leaf dust, and charred lime.",
      pairing: "Pairs with Smoked Kokum & Vetiver Tonic",
      image: "/images/special-malabar-prawns.jpg",
      alt: "Seared turmeric tiger prawns on handcrafted ceramic plate with kokum drizzle and curry leaves",
    },
    {
      id: "beetroot-burrata-chaat",
      name: "Ember-Roasted Ruby Beet & Burrata Chaat",
      region: "Old Delhi × Nilgiris",
      dietary: "veg",
      spiceLevel: 1,
      priceInr: 790,
      description:
        "Slow-charred Nilgiri beets layered with artisanal Malnad burrata, crisp Kashmiri chilli lotus-stem chips, emerald mint emulsion, and jaggery tamarind glaze.",
      pairing: "Pairs with Chilled Gondhoraj Lime Fizz",
      image: "/images/special-beetroot-chaat.jpg",
      alt: "Roasted ruby beetroot and burrata chaat with lotus stem chips and pomegranate on terracotta stoneware",
    },
    {
      id: "saffron-appam-moilee",
      name: "Kashmiri Saffron Moilee & Lacy Appam",
      region: "Alleppey Backwaters",
      dietary: "non-veg",
      spiceLevel: 2,
      priceInr: 1240,
      description:
        "Line-caught seer fish simmered tableside in cold-pressed coconut milk, Pampore saffron threads, ginger juliennes, and fermented toddy-style lacy hoppers.",
      pairing: "Pairs with Roasted Cumin & Ginger Shrub",
      image: "/images/hero-malabar-curry.jpg",
      alt: "Saffron coconut curry poured from hammered copper pot beside lacy appam and marigolds",
    },
    {
      id: "charred-cauliflower-hearth",
      name: "Heirloom Tandoori Gobhi & Saffron Makhani",
      region: "Awadh Hearth",
      dietary: "veg",
      spiceLevel: 2,
      priceInr: 860,
      description:
        "Tri-colour heirloom cauliflower florets marinated 18 hours in smoked Kashmiri chilli curd, roasted over tamarind coals, served over velvety heirloom tomato makhani.",
      pairing: "Pairs with Cardamom Cold-Brew Spritz",
      image: "/images/hero-tandoor-ember.jpg",
      alt: "Charred tri-colour heirloom cauliflower and saffron skewers over glowing clay tandoor embers",
    },
  ] as ChefSpecial[],

  menuSection: {
    title: "The Dining Menu",
    subtitle:
      "Browse strictly Vegetarian, Coastal Non-Vegetarian, or our 7-Course Chef's Tasting progression prepared fresh to order.",
    tastingMenu: {
      title: "The Monsoon Spice Trail",
      description:
        "Seven curated courses served nightly at 7:30 PM & 9:00 PM around our open-hearth marble counter, with dedicated Vegetarian and Coastal Non-Vegetarian menus.",
      vegPriceInr: 2900,
      nonVegPriceInr: 3400,
      pairingAddOnInr: 1150,
      notes: "100% Jain & gluten-free adaptations prepared with 24-hour notice.",
      courses: [
        {
          courseNumber: 1,
          title: "Amuse-Bouche",
          vegDish: "Warm Rasam Consommé & Crisp Pepper Pappad",
          nonVegDish: "Smoked Mussel Broth & Curry-Leaf Crisp",
          note: "Served tableside in hand-thrown clay cups",
        },
        {
          courseNumber: 2,
          title: "Chaat & Raw",
          vegDish: "Ember-Roasted Ruby Beet & Malnad Burrata",
          nonVegDish: "Kochi Tuna Tartare with Raw Mango & Sesame",
          note: "Chilled contrast of sweet tamarind & cold-pressed oil",
        },
        {
          courseNumber: 3,
          title: "Clay Hearth",
          vegDish: "Himalayan Morel & Roasted Walnut Seekh",
          nonVegDish: "24-Hour Pampore Saffron Murgh Malai Roast",
          note: "Seared over seasoned tamarind wood embers",
        },
        {
          courseNumber: 4,
          title: "Coastal Interlude",
          vegDish: "Gondhoraj Lime & Tender Coconut Sorbet",
          nonVegDish: "Gondhoraj Lime & Tender Coconut Sorbet",
          note: "Palate cleanser before the spice-forward mains",
        },
        {
          courseNumber: 5,
          title: "The Curry Table",
          vegDish: "Konkan Cashew & Drumstick Korma with Red Matta Rice",
          nonVegDish: "Tellicherry Seared Tiger Prawns & Lacy Appam",
          note: "Stone-ground morning masalas poured warm",
        },
        {
          courseNumber: 6,
          title: "Bread & Lentil",
          vegDish: "24-Hour Smoked Ghee Dal Zaffran & Truffle Kulcha",
          nonVegDish: "Awadhi Mutton Pulao & Smoked Ghee Dal Zaffran",
          note: "Slow-cooked overnight on dying tandoor coals",
        },
        {
          courseNumber: 7,
          title: "Sweet Finish",
          vegDish: "Saffron Pistachio Kulfi Mille-Feuille & Filter Kaapi Petit Four",
          nonVegDish: "Saffron Pistachio Kulfi Mille-Feuille & Filter Kaapi Petit Four",
          note: "Served with Chikmagalur estate chicory coffee",
        },
      ] as TastingCourse[],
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

  processSection: {
    title: "Crafted Over Tamarind Wood & Stone",
    subtitle:
      "Every evening service begins at dawn—from coastal boat landings and whole-spice roasting to 420°C tandoor embers and tableside copper pours.",
    featureImage: "/images/hero-tandoor-ember.jpg",
    featureImageAlt: "Open clay tandoor kitchen roasting heirloom cauliflower and spiced skewers over embers",
    steps: [
      {
        step: "01",
        title: "Sourcing",
        subtitle: "Coast & Farm Direct",
        description:
          "Line-caught Karwar seafood lands in our kitchen before noon alongside heirloom vegetables from organic Mysuru and Nilgiri growers.",
      },
      {
        step: "02",
        title: "Spice Grinding",
        subtitle: "Morning Tawa & Sil-Batta",
        description:
          "Fourteen single-origin spices—Byadagi chilli, Pampore saffron, Tellicherry pepper—are dry-roasted on cast iron and ground fresh daily.",
      },
      {
        step: "03",
        title: "Wood-Fire",
        subtitle: "420°C Clay & Tamarind Coal",
        description:
          "Seasoned tamarind wood burns clean with subtle fruit smoke, blistering sourdough kulchas and caramelising marinades in minutes.",
      },
      {
        step: "04",
        title: "Plating",
        subtitle: "Stoneware & Copper Service",
        description:
          "Each dish is finished on hand-thrown terracotta plates with warm copper-pot pours, fresh herb oils, and paired botanical shrubs.",
      },
    ] as ProcessStep[],
  },

  gallerySection: {
    title: "Inside the Courtyard & Kitchen",
    subtitle:
      "Click any photograph to inspect our sunlit terracotta courtyard, open wood-fire hearth, and signature coastal plates up close.",
    items: [
      {
        id: "gal-courtyard",
        title: "Sunlit Terracotta Courtyard",
        category: "Dining Space",
        caption: "Our 18-seat tropical courtyard framed by lime-plaster arches, Chettinad tiles, and evening lanterns.",
        image: "/images/hero-saffron-courtyard.jpg",
        alt: "Sunlit Indian fine dining courtyard with terracotta plaster walls and patterned tiles",
        featured: true,
      },
      {
        id: "gal-tandoor",
        title: "The 420°C Clay Hearth",
        category: "Wood-Fire Kitchen",
        caption: "Heirloom vegetables and saffron skewers seared live over seasoned tamarind embers.",
        image: "/images/hero-tandoor-ember.jpg",
        alt: "Glowing clay tandoor oven and copper hearth charring heirloom cauliflower skewers",
      },
      {
        id: "gal-prawns",
        title: "Tellicherry Tiger Prawns",
        category: "Coastal Plate",
        caption: "Turmeric-seared Karwar prawns with aged Goan kokum glaze and crisp curry leaves.",
        image: "/images/special-malabar-prawns.jpg",
        alt: "Seared turmeric tiger prawns on cobalt ceramic plate with kokum drizzle",
      },
      {
        id: "gal-moilee",
        title: "Tableside Malabar Pour",
        category: "Curry Craft",
        caption: "Pampore saffron coconut moilee poured warm from hammered copper beside lacy appam.",
        image: "/images/hero-malabar-curry.jpg",
        alt: "Hammered copper pot pouring saffron Malabar curry beside crisp lacy appam",
      },
      {
        id: "gal-chaat",
        title: "Ruby Beet & Burrata Chaat",
        category: "Vegetarian Signature",
        caption: "Charred Nilgiri beets, Malnad burrata, lotus-stem crisps, and tamarind-jaggery reduction.",
        image: "/images/special-beetroot-chaat.jpg",
        alt: "Roasted ruby beetroot and burrata chaat with lotus stem chips on stoneware",
      },
    ] as GalleryItem[],
  },

  testimonialsSection: {
    title: "Voices Around the Table",
    subtitle:
      "Reflections from Bengaluru diners, culinary critics, and private courtyard hosts.",
    items: [
      {
        id: "t-1",
        quote:
          "The tableside saffron moilee with lacy appam is the finest coastal course in Bengaluru right now—restrained heat, deep aroma, and zero shortcuts.",
        author: "Meera Nair",
        role: "Culinary Columnist, Bengaluru",
        occasion: "Chef's Counter Tasting",
      },
      {
        id: "t-2",
        quote:
          "Rare to find a fine-dining kitchen that treats its vegetarian tasting menu with equal fire and invention. The charred morel seekh and ruby beet chaat were unforgettable.",
        author: "Rohan & Kavya Deshmukh",
        role: "Indiranagar Regulars",
        occasion: "Anniversary Dinner · Courtyard",
      },
      {
        id: "t-3",
        quote:
          "We hosted sixteen visiting founders in the private courtyard alcove. Chef Aarav tailored a Jain-friendly and coastal feast side by side without missing a beat.",
        author: "Vikramaditya Rao",
        role: "Partner, Koramangala",
        occasion: "Private Courtyard Feast",
      },
      {
        id: "t-4",
        quote:
          "Skip the usual cocktails and ask for the zero-proof vetiver and smoked kokum pairing. Each glass cuts through the Tellicherry pepper brilliantly.",
        author: "Ananya Sen",
        role: "Architecture & Design Editor",
        occasion: "Friday Prime Seating",
      },
    ] as Testimonial[],
  },

  pricingSection: {
    title: "Tasting Menus & Private Dining",
    subtitle:
      "Switch between Vegetarian and Coastal Feast progressions to preview per-guest pricing in INR, then prefill your table reservation in one click.",
    toggleOptions: {
      vegLabel: "Vegetarian Progression",
      coastalLabel: "Coastal Feast",
    },
    packages: [
      {
        id: "chefs-table",
        name: "7-Course Chef's Counter",
        subtitle: "Seated directly facing the open tamarind-wood hearth",
        recommended: true,
        vegPriceInr: 2900,
        coastalPriceInr: 3400,
        priceUnit: "per guest",
        vegSummary:
          "Seven seasonal vegetarian courses showcasing heirloom Nilgiri produce, Himalayan morels, and 24-hour smoked dal.",
        coastalSummary:
          "Seven coastal & hearth courses featuring Karwar tiger prawns, Alleppey seer fish moilee, and Bannur lamb.",
        features: [
          "7 plated courses with live chef commentary",
          "Welcome kokum & vetiver aperitif",
          "Optional Zero-Proof Botanical Pairing (+₹1,150)",
          "7:30 PM & 9:00 PM nightly seatings",
        ],
        prefillDietary: "Strictly Vegetarian",
        prefillZone: "Chef's Hearth Counter",
        prefillPartySize: "2 Guests",
        prefillNote: "Booking 7-Course Chef's Counter Tasting",
      },
      {
        id: "weekend-feast",
        name: "Curated Family Table",
        subtitle: "Generous 5-course shared feast for lunch or dinner",
        vegPriceInr: 2150,
        coastalPriceInr: 2650,
        priceUnit: "per guest (min 4)",
        vegSummary:
          "Shared small plates, clay-oven kulchas, two signature regional curries, red Matta rice, and kulfi mille-feuille.",
        coastalSummary:
          "Includes Tellicherry tiger prawns, Guntur chilli crab pav, Malabar curry service, parottas, and dessert.",
        features: [
          "5 shared courses served in hammered copper",
          "Hand-tossed Malabar parottas & sourdough kulchas",
          "Complimentary Filter Kaapi service",
          "Available for lunch & prime dinner",
        ],
        prefillDietary: "Mixed (Veg & Non-Veg)",
        prefillZone: "Main Dining Room",
        prefillPartySize: "4 Guests",
        prefillNote: "Booking Curated Family Table (5-Course Shared)",
      },
      {
        id: "private-courtyard",
        name: "Private Courtyard Alcove",
        subtitle: "Exclusive open-air dining under Chettinad arches",
        vegPriceInr: 3600,
        coastalPriceInr: 4200,
        priceUnit: "per guest (8–18 guests)",
        vegSummary:
          "Bespoke 7-course vegetarian or Jain-friendly celebration menu with dedicated sommelier and floral table styling.",
        coastalSummary:
          "Whole coastal seafood & tandoor showcase carved tableside with paired botanicals or reserve wines.",
        features: [
          "Private sunlit or candlelit courtyard for up to 18 guests",
          "Printed custom keepsake menus for your table",
          "Dedicated service captain & tableside pours",
          "Custom cake or celebration dessert included",
        ],
        prefillDietary: "Mixed (Veg & Non-Veg)",
        prefillZone: "Sunlit Courtyard",
        prefillPartySize: "8+ Private Courtyard",
        prefillNote: "Enquiring about Private Courtyard Alcove Dining",
      },
    ] as PricingPackage[],
  },

  faqSection: {
    title: "Before You Dine",
    subtitle:
      "Helpful notes on dietary adaptations, Chef's Counter timings, valet parking, and private gatherings.",
    items: [
      {
        id: "faq-1",
        question: "Do you offer dedicated Vegetarian, Vegan, and Jain menus?",
        answer:
          "Yes. Nearly half of our à la carte menu is strictly vegetarian with dedicated wood-fire skewers and separate cookware. Full Vegan, Gluten-Free, and No-Onion-Garlic Jain adaptations of the 7-Course Tasting Menu are prepared gladly with 24 hours' notice.",
      },
      {
        id: "faq-2",
        question: "What is the difference between the Sunlit Courtyard and Chef's Hearth Counter?",
        answer:
          "The Sunlit Courtyard sits under open-sky lime-plaster arches surrounded by tropical greens—ideal for unhurried dinners and celebrations. The Chef's Hearth Counter wraps around our marble pass so you can watch the 420°C tandoor and tableside plating up close.",
      },
      {
        id: "faq-3",
        question: "Is valet parking available on 100 Feet Road?",
        answer:
          "Yes. Complimentary valet parking is available at our 100 Feet Road gate throughout lunch and dinner service. We are also a 600-metre walk from the Indiranagar Metro Station.",
      },
      {
        id: "faq-4",
        question: "Do you serve alcoholic cocktails or zero-proof pairings?",
        answer:
          "Our dining room spotlights a curated zero-proof botanical bar—house kokum shrubs, vetiver distillates, and Chikmagalur coffee spritzes—alongside an Indian & Old World reserve wine list curated to pair with coastal spices.",
      },
      {
        id: "faq-5",
        question: "What is your reservation hold and cancellation policy?",
        answer:
          "Tables are held for 15 minutes past your reserved seating time. For groups of 6 or more and Chef's Counter tasting bookings, please notify us on WhatsApp at least 6 hours prior if your plans change.",
      },
    ] as FaqItem[],
  },

  reservation: {
    title: "Reserve Your Table",
    subtitle:
      "Request lunch, prime dinner, or a Chef's Counter tasting. Receive instant confirmation on screen and dispatch directly to our maître d' on WhatsApp.",
    timeSlots: [
      "12:30 PM · Lunch",
      "1:45 PM · Lunch",
      "7:00 PM · Early Seating",
      "8:30 PM · Prime Dinner",
      "10:00 PM · Late Supper",
    ],
    partySizes: ["2 Guests", "4 Guests", "6 Guests", "8+ Private Courtyard"],
    seatingZones: [
      { id: "courtyard", label: "Sunlit Courtyard", note: "Open-air terracotta & tropical palms" },
      { id: "counter", label: "Chef's Hearth Counter", note: "Watch the wood-fire plating live" },
      { id: "main", label: "Main Dining Room", note: "Candlelit Chettinad room" },
    ],
    dietaryOptions: ["Mixed (Veg & Non-Veg)", "Strictly Vegetarian", "Jain / No Onion-Garlic"],
    policyNote:
      "Tables are held for 15 minutes. Complimentary valet parking at 100 Feet Road entrance.",
  },

  contact: {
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
      { days: "Monday", time: "Closed for Spice Roasting & Prep" },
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
    note: "Crafted around seasonal Indian coastal harvests and tamarind-wood fire in Indiranagar, Bengaluru.",
    copyright: "© 2026 Zaffran & Clay Hospitality Pvt. Ltd.",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "WhatsApp", href: "https://wa.me/919845012345" },
      { label: "Directions", href: "https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru" },
    ],
  },
};
