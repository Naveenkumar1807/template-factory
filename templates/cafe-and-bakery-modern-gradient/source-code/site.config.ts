export interface MenuItem {
  id: string;
  name: string;
  category:
    | "Sourdough & Loaves"
    | "Viennoiserie & Pastries"
    | "Specialty Coffee"
    | "Savory Tartines";
  priceInr: number;
  weightOrSize: string;
  description: string;
  image: string;
  imageAlt: string;
  eggless: boolean;
  vegan?: boolean;
  bestseller?: boolean;
  ovenBatchTime?: string;
}

export interface FreshBakeItem {
  id: string;
  name: string;
  pullTime: string;
  batchLabel: string;
  status: "Warm Out of Oven" | "Cooling on Rack" | "Next Oven Pull";
  traysLeft: string;
  priceInr: number;
  weight: string;
  eggless: boolean;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface InstagramPost {
  id: string;
  caption: string;
  likes: number;
  tag: string;
  image: string;
  imageAlt: string;
  aspect: "tall" | "square" | "wide";
}

export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig = {
  brand: {
    name: "Kora Bakehouse",
    shortMark: "KB",
    tagline: "Small-Batch Sourdough & Chikmagalur Estate Coffee",
    neighbourhood: "Bandra West, Mumbai",
    established: "Est. 2021 · Chapel Road",
    description:
      "Wild-fermented country loaves, jaggery-cardamom viennoiserie, and single-origin South Indian filter & pour-over coffee baked fresh in four daily oven pulls.",
  },

  seo: {
    title: "Kora Bakehouse — Artisanal Sourdough Bakery & Specialty Cafe in Bandra, Mumbai",
    description:
      "Order today's fresh sourdough loaves, cardamom kouign-amann, and Chikmagalur pour-over coffee straight on WhatsApp. Open daily in Bandra West, Mumbai.",
    url: "https://korabakehouse.example",
    ogImage: "/images/hero-bakery.jpg",
    locale: "en_IN",
    keywords: [
      "sourdough bakery Mumbai",
      "Bandra cafe",
      "artisanal bakery Bandra West",
      "specialty coffee Chikmagalur",
      "fresh bakes WhatsApp order",
    ],
  },

  theme: {
    defaultMode: "light" as "light" | "dark",
    lightLabel: "Morning Oven",
    darkLabel: "Roastery Night",
    light: {
      canvas: "#FBF8F3",
      surface: "#F4EDE2",
      card: "#FFFFFF",
      ink: "#1E1410",
      muted: "#65534A",
      border: "#E6DACB",
      jaggery: "#D97724",
      cinnamon: "#C84B31",
      roseberry: "#B83B5E",
      pistachio: "#1E7A56",
    },
    dark: {
      canvas: "#120C09",
      surface: "#1B130F",
      card: "#251A14",
      ink: "#FAF3EB",
      muted: "#BFAEA2",
      border: "#382921",
      jaggery: "#F59E42",
      cinnamon: "#F26B5B",
      roseberry: "#E85D88",
      pistachio: "#4ADE80",
    },
  },

  navigation: [
    { label: "Today's Bakes", href: "#fresh-bakes" },
    { label: "Menu", href: "#menu" },
    { label: "WhatsApp Order", href: "#order" },
    { label: "Instagram", href: "#instagram" },
    { label: "Visit Us", href: "#visit" },
  ] satisfies NavLink[],

  contact: {
    whatsappNumber: "919820411890",
    whatsappDisplay: "+91 98204 11890",
    whatsappDefaultMessage:
      "Namaste Kora Bakehouse! I would like to check today's fresh bake availability and place an order.",
    phoneDisplay: "+91 22 2640 7742",
    email: "hello@korabakehouse.example",
    instagramHandle: "@kora.bakehouse",
    instagramUrl: "https://instagram.com",
    addressLine1: "14, Ground Floor, Veronica Terraces",
    addressLine2: "Chapel Road, Ranwar, Bandra West",
    cityPin: "Mumbai, Maharashtra 400050",
    landmark: "Opposite St. Jude Bakery Lane, 4 mins from Hill Road",
    hours: [
      { days: "Tuesday – Friday", time: "07:30 AM – 09:30 PM" },
      { days: "Saturday – Sunday", time: "07:00 AM – 10:30 PM" },
      { days: "Monday", time: "Closed (Starter Refresh & Mill Day)" },
    ],
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Chapel%20Road%2C%20Bandra%20West%2C%20Mumbai%20400050&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Chapel+Road+Bandra+West+Mumbai+400050",
  },

  hero: {
    headlinePrefix: "Warm loaves, caramelised crusts &",
    headlineGradient: "morning espresso.",
    subtitle:
      "Stone-milled Khapli wheat sourdough, cultured butter croissants, and Ratnagiri Estate pour-overs—pulled from our deck oven four times a day in Bandra West.",
    primaryCta: "Order on WhatsApp",
    secondaryCta: "Browse Today's Menu",
    heroImage: "/images/hero-bakery.jpg",
    heroImageAlt:
      "Freshly baked golden croissants, flour-dusted sourdough boule, cardamom pastries, and stoneware coffee carafe on warm travertine counter",
    ovenStatusTile: {
      label: "Live Oven Clock",
      nextPullTitle: "Jaggery Cinnamon Babka & Country Boule",
      nextPullTime: "11:30 AM Pull",
      detail: "Reserve warm loaves on WhatsApp before the tray sells out.",
    },
    roasteryTile: {
      label: "This Week's Pour-Over",
      roastName: "Ratnagiri Estate · Washed Arabica",
      tastingNotes: "Roasted hazelnut, jaggery caramel & blood orange",
      priceInr: 280,
    },
  },

  marqueeBakes: [
    { time: "07:30 AM", item: "Khapli Country Sourdough", note: "Hot off the hearth" },
    { time: "08:15 AM", item: "Cultured Butter Croissant", note: "27-layer lamination" },
    { time: "09:30 AM", item: "Cardamom Kouign-Amann", note: "Caramelised jaggery crust" },
    { time: "11:30 AM", item: "Spiced Jaggery Babka", note: "Eggless small batch" },
    { time: "12:45 PM", item: "Whipped Paneer & Dukkah Tartine", note: "Served until 5 PM" },
    { time: "04:00 PM", item: "Rosewater Pistachio Bostock", note: "Afternoon coffee pairing" },
  ],

  freshBakesSection: {
    eyebrow: "Oven Schedule · Baked Daily",
    title: "Today's Fresh Bakes",
    subtitle:
      "Every tray is baked in small batches without commercial improvers. Tap any warm bake to add it straight to your WhatsApp pickup bag.",
    items: [
      {
        id: "bake-khapli-boule",
        name: "36-Hour Khapli Country Sourdough",
        pullTime: "07:30 AM & 11:30 AM",
        batchLabel: "Batch #01 · Stone Hearth",
        status: "Warm Out of Oven",
        traysLeft: "6 loaves left",
        priceInr: 360,
        weight: "750g whole loaf",
        eggless: true,
        description:
          "Long cold-fermented emmer wheat and organic unbleached bread flour with a blistered mahogany crust and open custardy crumb.",
        image: "/images/bake-sourdough.jpg",
        imageAlt:
          "Halved artisan country sourdough boule showing honeycomb crumb on oak board",
        featured: true,
      },
      {
        id: "bake-kouign-amann",
        name: "Malabar Cardamom Kouign-Amann",
        pullTime: "09:30 AM",
        batchLabel: "Batch #02 · Viennoiserie",
        status: "Warm Out of Oven",
        traysLeft: "9 pastries left",
        priceInr: 240,
        weight: "110g single",
        eggless: true,
        description:
          "Crisp, shattering laminated dough folded with organic palm jaggery and freshly crushed green cardamom pods.",
        image: "/images/bake-pastry.jpg",
        imageAlt:
          "Golden laminated cardamom kouign-amann, pistachio croissant, and braided babka on ceramic platter",
      },
      {
        id: "bake-jaggery-babka",
        name: "Spiced Jaggery & Dark Cocoa Babka",
        pullTime: "11:30 AM",
        batchLabel: "Batch #03 · Tea Loaf",
        status: "Cooling on Rack",
        traysLeft: "4 loaves left",
        priceInr: 440,
        weight: "480g loaf",
        eggless: true,
        description:
          "Braided brioche-style loaf layered with 70% Idukki dark chocolate ganache, toasted hazelnuts, and muscovado jaggery.",
        image: "/images/bake-pastry.jpg",
        imageAlt: "Braided dark chocolate and jaggery babka loaf",
      },
      {
        id: "bake-pistachio-bostock",
        name: "Rosewater & Pistachio Bostock",
        pullTime: "04:00 PM",
        batchLabel: "Batch #04 · Afternoon Drop",
        status: "Next Oven Pull",
        traysLeft: "Pre-order open",
        priceInr: 260,
        weight: "140g slice",
        eggless: false,
        description:
          "Thick-cut brioche soaked in Kannauj rosewater syrup, baked under almond-pistachio frangipane and crushed Iranian pistachios.",
        image: "/images/hero-bakery.jpg",
        imageAlt: "Rosewater pistachio pastry and golden croissants",
      },
    ] satisfies FreshBakeItem[],
  },

  menuSection: {
    eyebrow: "All-Day Counter & Roastery",
    title: "Menu with Photos",
    subtitle:
      "Filter by category or toggle eggless options. Prices are in INR inclusive of freshly milled ingredients and house packaging.",
    categories: [
      "All",
      "Sourdough & Loaves",
      "Viennoiserie & Pastries",
      "Specialty Coffee",
      "Savory Tartines",
    ] as const,
    items: [
      {
        id: "menu-khapli-boule",
        name: "Khapli & Emmer Country Boule",
        category: "Sourdough & Loaves",
        priceInr: 360,
        weightOrSize: "750g loaf",
        description:
          "Naturally leavened 36-hour sourdough with nutty Maharashtra Khapli wheat and blistered crust.",
        image: "/images/bake-sourdough.jpg",
        imageAlt: "Country sourdough boule halved on wooden board",
        eggless: true,
        vegan: true,
        bestseller: true,
        ovenBatchTime: "07:30 AM",
      },
      {
        id: "menu-seeded-rye",
        name: "Roasted Sesame & Flax Sourdough",
        category: "Sourdough & Loaves",
        priceInr: 390,
        weightOrSize: "780g loaf",
        description:
          "Rolled in toasted white and black sesame, sunflower kernels, and golden flaxseed for crisp sandwich slices.",
        image: "/images/bake-sourdough.jpg",
        imageAlt: "Seeded artisan sourdough loaf",
        eggless: true,
        vegan: true,
        ovenBatchTime: "08:00 AM",
      },
      {
        id: "menu-cardamom-kouign",
        name: "Cardamom Jaggery Kouign-Amann",
        category: "Viennoiserie & Pastries",
        priceInr: 240,
        weightOrSize: "110g piece",
        description:
          "27-layer cultured butter pastry caramelised in brass rings with crushed green cardamom.",
        image: "/images/bake-pastry.jpg",
        imageAlt: "Caramelised cardamom kouign-amann pastry",
        eggless: true,
        bestseller: true,
        ovenBatchTime: "09:30 AM",
      },
      {
        id: "menu-almond-croissant",
        name: "Twice-Baked Pistachio Croissant",
        category: "Viennoiserie & Pastries",
        priceInr: 290,
        weightOrSize: "135g piece",
        description:
          "Filled with roasted almond-pistachio cream, topped with toasted nuts and wildflower honey glaze.",
        image: "/images/hero-bakery.jpg",
        imageAlt: "Flaky golden croissant dusted with nuts",
        eggless: false,
        bestseller: true,
        ovenBatchTime: "08:15 AM",
      },
      {
        id: "menu-jaggery-babka",
        name: "Idukki Dark Chocolate Babka",
        category: "Viennoiserie & Pastries",
        priceInr: 440,
        weightOrSize: "480g loaf",
        description:
          "Soft eggless swirl loaf ribboned with single-origin Kerala 70% dark chocolate and cinnamon.",
        image: "/images/bake-pastry.jpg",
        imageAlt: "Braided chocolate babka loaf",
        eggless: true,
        ovenBatchTime: "11:30 AM",
      },
      {
        id: "menu-ratnagiri-pourover",
        name: "Ratnagiri Estate V60 Pour-Over",
        category: "Specialty Coffee",
        priceInr: 280,
        weightOrSize: "240ml carafe",
        description:
          "Light-medium washed Arabica from Chikmagalur with notes of toasted hazelnut, jaggery, and sweet mandarin.",
        image: "/images/coffee-pourover.svg",
        imageAlt: "Pour-over specialty coffee carafe on terracotta counter",
        eggless: true,
        vegan: true,
        bestseller: true,
      },
      {
        id: "menu-espresso-tonic",
        name: "Spiced Orange Espresso Tonic",
        category: "Specialty Coffee",
        priceInr: 295,
        weightOrSize: "300ml iced",
        description:
          "Double ristretto pulled over artisanal Indian tonic water, dehydrated Nagpur orange, and cardamom mist.",
        image: "/images/coffee-pourover.svg",
        imageAlt: "Iced espresso tonic with dehydrated orange slice",
        eggless: true,
        vegan: true,
      },
      {
        id: "menu-jaggery-cortado",
        name: "Palm Jaggery Oat Cortado",
        category: "Specialty Coffee",
        priceInr: 260,
        weightOrSize: "160ml hot",
        description:
          "Double espresso balanced with steamed barista oat milk and a drizzle of smoked palm jaggery reduction.",
        image: "/images/hero-bakery.jpg",
        imageAlt: "Warm espresso coffee alongside pastries",
        eggless: true,
        vegan: true,
      },
      {
        id: "menu-ricotta-tartine",
        name: "Whipped Paneer & Confit Tomato Tartine",
        category: "Savory Tartines",
        priceInr: 410,
        weightOrSize: "220g plated",
        description:
          "Grilled country sourdough topped with house-whipped herb paneer ricotta, blistered cherry tomatoes, and dukkah.",
        image: "/images/menu-tartine.jpg",
        imageAlt: "Sourdough tartine topped with whipped ricotta and roasted tomatoes",
        eggless: true,
        bestseller: true,
      },
      {
        id: "menu-mushroom-tartine",
        name: "Truffle Butter & Wild Mushroom Toast",
        category: "Savory Tartines",
        priceInr: 450,
        weightOrSize: "240g plated",
        description:
          "Oyster and shiitake mushrooms seared with garlic thyme butter over toasted sesame sourdough and aged cheddar.",
        image: "/images/menu-tartine.jpg",
        imageAlt: "Savory toasted sourdough tartine on stoneware plate",
        eggless: true,
      },
    ] satisfies MenuItem[],
  },

  whatsappOrder: {
    eyebrow: "Direct Bakehouse Dispatch",
    title: "Order on WhatsApp",
    subtitle:
      "Build your basket below and send a clean itemized order directly to our Bandra counter—zero aggregator markups.",
    pickupSlots: [
      "08:30 AM – 10:30 AM (Morning Batch)",
      "11:30 AM – 01:30 PM (Midday Hearth)",
      "04:00 PM – 06:30 PM (Evening Coffee)",
    ],
    deliveryNote:
      "Local Dunzo/Porter delivery available within 5 km of Bandra West (flat ₹60 packaging & dispatch).",
    gstNote: "Menu prices exclude 5% restaurant GST; final bill shared on WhatsApp confirmation.",
  },

  instagramSection: {
    eyebrow: "Fresh from the Bandra Counter",
    title: "Inside @kora.bakehouse",
    subtitle:
      "Morning lamination pulls, weekend sourdough workshops, and pour-overs in dappled Chapel Road sunlight.",
    ctaLabel: "Follow @kora.bakehouse",
    posts: [
      {
        id: "ig-1",
        caption: "07:30 AM hearth pull: 36-hour Khapli boules singing on the cooling rack.",
        likes: 418,
        tag: "Morning Pull",
        image: "/images/bake-sourdough.jpg",
        imageAlt: "Freshly sliced sourdough loaf on oak board",
        aspect: "tall",
      },
      {
        id: "ig-2",
        caption: "Sunlit mornings at Chapel Road — croissants and Ratnagiri V60 ready by 8.",
        likes: 612,
        tag: "Chapel Road",
        image: "/images/cafe-interior.jpg",
        imageAlt: "Sunlit boutique bakery counter with glass pastry cloche",
        aspect: "wide",
      },
      {
        id: "ig-3",
        caption: "Caramelised cardamom kouign-amann glazed with organic palm jaggery.",
        likes: 349,
        tag: "Viennoiserie",
        image: "/images/bake-pastry.jpg",
        imageAlt: "Cardamom kouign-amann and braided babka",
        aspect: "square",
      },
      {
        id: "ig-4",
        caption: "Beat the afternoon humidity with our Nagpur Orange Espresso Tonic.",
        likes: 284,
        tag: "Roastery Bar",
        image: "/images/coffee-pourover.svg",
        imageAlt: "Pour-over carafe and iced espresso tonic",
        aspect: "square",
      },
      {
        id: "ig-5",
        caption: "Lunch on stoneware: whipped herb paneer, confit tomatoes, and toasted dukkah.",
        likes: 376,
        tag: "All-Day Tartines",
        image: "/images/menu-tartine.jpg",
        imageAlt: "Whipped ricotta and tomato sourdough tartine",
        aspect: "wide",
      },
    ] satisfies InstagramPost[],
  },

  footer: {
    note: "All loaves and viennoiserie are baked fresh in small batches in Bandra West, Mumbai. Custom celebratory croissant boxes available on 24-hour WhatsApp notice.",
    dietaryNote: "Eggless & vegan sourdough bakes are prepared on dedicated stone trays.",
    copyright: "© 2026 Kora Bakehouse · Bandra West, Mumbai",
  },
} as const;

export type SiteConfig = typeof siteConfig;
