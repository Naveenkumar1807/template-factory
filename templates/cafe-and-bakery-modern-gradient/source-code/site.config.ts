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

export interface GalleryPhoto {
  id: string;
  caption: string;
  likes: number;
  tag: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  neighbourhood: string;
  favouriteOrder: string;
  rating: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  singlePriceInr: number;
  clubPriceInr: number;
  singleUnitLabel: string;
  clubUnitLabel: string;
  popular?: boolean;
  includes: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
    title:
      "Kora Bakehouse — Artisanal Sourdough Bakery & Specialty Cafe in Bandra, Mumbai",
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
      jaggeryDeep: "#A94F12",
    },
    dark: {
      canvas: "#120C09",
      surface: "#1B130F",
      card: "#251A14",
      ink: "#FAF3EB",
      muted: "#BFAEA2",
      border: "#382921",
      jaggery: "#F59E42",
      jaggeryDeep: "#D97724",
    },
  },

  navigation: [
    { label: "Today's Bakes", href: "#fresh-bakes" },
    { label: "Menu", href: "#menu" },
    { label: "Our Craft", href: "#process" },
    { label: "Boxes & Club", href: "#pricing" },
    { label: "Visit", href: "#visit" },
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
      "Stone-milled Khapli wheat sourdough, cultured butter croissants, and Ratnagiri Estate pour-overs—pulled warm from our Bandra deck oven four times daily.",
    primaryCta: "Order on WhatsApp",
    secondaryCta: "Explore Today's Menu",
    heroImage: "/images/hero-bakery.jpg",
    heroImageAlt:
      "Freshly baked golden croissants, flour-dusted sourdough boule, cardamom pastries, and stoneware coffee carafe on warm travertine counter",
  },

  trustStrip: [
    {
      id: "rating",
      label: "4.9 ★ Guest Rating",
      detail: "1,240+ Bandra regulars",
      icon: "star" as const,
    },
    {
      id: "grain",
      label: "Stone-Milled Khapli",
      detail: "36-hour wild fermentation",
      icon: "wheat" as const,
    },
    {
      id: "coffee",
      label: "Chikmagalur Arabica",
      detail: "Ratnagiri Estate micro-lots",
      icon: "coffee" as const,
    },
    {
      id: "pulls",
      label: "4 Daily Oven Pulls",
      detail: "Dedicated eggless hearth trays",
      icon: "flame" as const,
    },
  ],

  marqueeBakes: [
    { time: "07:30 AM", item: "Khapli Country Sourdough", note: "Hot off the hearth" },
    { time: "08:15 AM", item: "Cultured Butter Croissant", note: "27-layer lamination" },
    { time: "09:30 AM", item: "Cardamom Kouign-Amann", note: "Caramelised jaggery crust" },
    { time: "11:30 AM", item: "Spiced Jaggery Babka", note: "Eggless small batch" },
    { time: "12:45 PM", item: "Whipped Paneer & Dukkah Tartine", note: "Served until 5 PM" },
    { time: "04:00 PM", item: "Rosewater Pistachio Bostock", note: "Afternoon coffee pairing" },
  ],

  freshBakesSection: {
    eyebrow: "Oven Schedule",
    title: "Today's Fresh Bakes",
    subtitle:
      "Every tray is baked in small batches without commercial improvers. Add warm loaves directly to your WhatsApp pickup bag.",
    items: [
      {
        id: "bake-khapli-boule",
        name: "36-Hour Khapli Country Sourdough",
        pullTime: "07:30 AM & 11:30 AM",
        batchLabel: "Batch 01 · Stone Hearth",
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
        batchLabel: "Batch 02 · Viennoiserie",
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
        batchLabel: "Batch 03 · Tea Loaf",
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
        batchLabel: "Batch 04 · Afternoon Drop",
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
        image: "/images/cafe-interior.jpg",
        imageAlt: "Sunlit Kora Bakehouse espresso and pour-over coffee bar",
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
        image: "/images/cafe-interior.jpg",
        imageAlt: "Espresso counter serving iced spiced orange tonic",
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

  processSection: {
    eyebrow: "From Grain to Counter",
    title: "Four quiet hours before Bandra wakes.",
    subtitle:
      "No commercial yeast shortcuts, no frozen dough pucks. Every loaf and espresso follows a measured craft rhythm.",
    steps: [
      {
        number: "01",
        title: "Slow Fermentation",
        summary: "36-hour cold proof with wild levain.",
        detail:
          "Stone-milled Maharashtra Khapli wheat and unbleached flour rest at 4°C for deep flavour, gentle acidity, and effortless digestibility.",
      },
      {
        number: "02",
        title: "Single-Origin Roast",
        summary: "Chikmagalur & Ratnagiri micro-lots.",
        detail:
          "We cup and roast washed Arabica beans weekly in small batches for sweet hazelnut body and clean caramelised jaggery notes.",
      },
      {
        number: "03",
        title: "Laminated at Dawn",
        summary: "27 crisp layers of cultured butter.",
        detail:
          "Our pastry bench begins at 4:00 AM, folding cold cultured butter with freshly cracked Malabar cardamom and palm jaggery.",
      },
      {
        number: "04",
        title: "Warm Counter Pickup",
        summary: "Reserved straight from the rack.",
        detail:
          "Pick a timed oven pull in your WhatsApp order bag and collect loaves still crackling on our Chapel Road counter.",
      },
    ] satisfies ProcessStep[],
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
    gstNote:
      "Menu prices exclude 5% restaurant GST; final bill shared on WhatsApp confirmation.",
  },

  gallerySection: {
    eyebrow: "Inside the Bakehouse",
    title: "Morning light on Chapel Road.",
    subtitle:
      "Click any photograph to inspect today's bakes, crumb textures, and our Bandra counter up close.",
    ctaLabel: "Follow @kora.bakehouse",
    posts: [
      {
        id: "gal-1",
        caption:
          "07:30 AM hearth pull: 36-hour Khapli country boules cooling on oak boards.",
        likes: 418,
        tag: "Morning Pull",
        image: "/images/bake-sourdough.jpg",
        imageAlt: "Freshly sliced sourdough loaf on oak board",
      },
      {
        id: "gal-2",
        caption:
          "Sunlit mornings at Chapel Road — croissants and Ratnagiri V60 ready by 8 AM.",
        likes: 612,
        tag: "Chapel Road",
        image: "/images/cafe-interior.jpg",
        imageAlt: "Sunlit boutique bakery counter with glass pastry cloche",
      },
      {
        id: "gal-3",
        caption:
          "Caramelised cardamom kouign-amann and dark cocoa babka glazed with palm jaggery.",
        likes: 349,
        tag: "Viennoiserie",
        image: "/images/bake-pastry.jpg",
        imageAlt: "Cardamom kouign-amann and braided babka",
      },
      {
        id: "gal-4",
        caption:
          "Golden croissants, dusted boules, and warm stoneware espresso service.",
        likes: 495,
        tag: "Counter Spread",
        image: "/images/hero-bakery.jpg",
        imageAlt: "Golden croissants, sourdough boule, and stoneware coffee carafe",
      },
      {
        id: "gal-5",
        caption:
          "Lunch on stoneware: whipped herb paneer, confit tomatoes, and toasted dukkah.",
        likes: 376,
        tag: "All-Day Tartines",
        image: "/images/menu-tartine.jpg",
        imageAlt: "Whipped ricotta and tomato sourdough tartine",
      },
    ] satisfies GalleryPhoto[],
  },

  testimonialsSection: {
    eyebrow: "Word Around Bandra",
    title: "Loved by neighbourhood regulars.",
    subtitle:
      "Notes from daily bread subscribers, espresso purists, and weekend brunch tables across Mumbai.",
    items: [
      {
        id: "rev-1",
        quote:
          "The 36-hour Khapli boule has ruined supermarket bread for our home forever. Crust stays crisp for two days and the WhatsApp pickup takes ten seconds.",
        guestName: "Meera Deshmukh",
        neighbourhood: "Pali Hill, Bandra West",
        favouriteOrder: "Khapli Country Boule & Oat Cortado",
        rating: 5,
      },
      {
        id: "rev-2",
        quote:
          "Finally an eggless kouign-amann in Mumbai that actually shatters like classic French viennoiserie. The Malabar cardamom and jaggery balance is unreal.",
        guestName: "Rohan Malhotra",
        neighbourhood: "Khar West",
        favouriteOrder: "Cardamom Jaggery Kouign-Amann",
        rating: 5,
      },
      {
        id: "rev-3",
        quote:
          "We switched our studio Fridays to Kora's Brunch Gathering Box. Everything arrives warm, neatly packed, and zero aggregator surge fees.",
        guestName: "Tara & Kabir Nair",
        neighbourhood: "Chapel Road, Bandra",
        favouriteOrder: "Bandra Brunch Gathering Box",
        rating: 5,
      },
      {
        id: "rev-4",
        quote:
          "Their Ratnagiri V60 pour-over alongside the whipped paneer tartine is my quiet Sunday ritual. Calm sunlit space even on a busy weekend.",
        guestName: "Siddharth Kulkarni",
        neighbourhood: "Worli Sea Face",
        favouriteOrder: "Ratnagiri V60 & Paneer Tartine",
        rating: 5,
      },
    ] satisfies TestimonialItem[],
  },

  pricingSection: {
    eyebrow: "Curated Boxes & Subscriptions",
    title: "Take the bakehouse home.",
    subtitle:
      "Order a single box for weekend hosting or join our Monthly Club for recurring weekly loaves and roasted coffee at 15% savings.",
    singleLabel: "Single Order",
    clubLabel: "Monthly Club (Save 15%)",
    packages: [
      {
        id: "box-viennoiserie",
        name: "Morning Viennoiserie Box",
        tagline: "Four warm laminated pastries boxed for gifting or Sunday coffee.",
        singlePriceInr: 950,
        clubPriceInr: 3400,
        singleUnitLabel: "Box of 4 pastries",
        clubUnitLabel: "4 weekly boxes / month",
        includes: [
          "2x Cardamom Jaggery Kouign-Amann (Eggless)",
          "1x Twice-Baked Pistachio Croissant",
          "1x Spiced Jaggery Babka Slice",
          "Hand-stamped linen gift ribbon & reheating card",
        ],
      },
      {
        id: "box-sourdough-club",
        name: "Weekend Sourdough & Filter Kit",
        tagline: "Our signature hearth loaves paired with fresh Chikmagalur beans.",
        singlePriceInr: 1350,
        clubPriceInr: 4800,
        singleUnitLabel: "2 loaves + 250g roast",
        clubUnitLabel: "4 weekly kits / month",
        popular: true,
        includes: [
          "1x 750g Khapli Country Sourdough Boule",
          "1x 780g Roasted Sesame & Flax Loaf",
          "250g Ratnagiri Estate Washed Arabica (Whole or V60)",
          "120g House Whipped Cultured Herb Butter",
        ],
      },
      {
        id: "box-brunch-gathering",
        name: "Bandra Brunch Gathering Box",
        tagline: "Built for 6–8 guests, studio mornings, and housewarming tables.",
        singlePriceInr: 2650,
        clubPriceInr: 9500,
        singleUnitLabel: "Feeds 6–8 guests",
        clubUnitLabel: "4 weekly spreads / month",
        includes: [
          "2x Artisanal Country Sourdough Loaves (pre-sliced option)",
          "6x Assorted Eggless Pastries & Babka Slices",
          "4x 250ml Chikmagalur Cold Brew Glass Bottles",
          "House Whipped Paneer Ricotta & Confit Tomato Jar",
        ],
      },
    ] satisfies PricingPackage[],
  },

  faqSection: {
    eyebrow: "Good to Know",
    title: "Questions guests ask most.",
    subtitle:
      "Everything about allergens, dedicated eggless trays, pre-order cutoffs, and Bandra delivery.",
    items: [
      {
        id: "faq-eggless",
        question: "Are your eggless bakes made on separate trays?",
        answer:
          "Yes. Our sourdough loaves, Cardamom Kouign-Amann, Spiced Jaggery Babka, and savory tartines are 100% eggless and baked on dedicated stone hearth decks and parchment trays to prevent cross-contact.",
      },
      {
        id: "faq-allergens",
        question: "What allergens should guests be aware of?",
        answer:
          "All breads contain wheat gluten (Khapli emmer and bread wheat). Our viennoiserie uses cultured dairy butter, and several pastries contain tree nuts (pistachios, almonds, hazelnuts) or sesame seeds. Oat milk is available for all espresso drinks.",
      },
      {
        id: "faq-catering",
        question: "How far in advance should I book bulk catering or custom boxes?",
        answer:
          "For orders above 12 pastries, office brunch spreads, or custom celebration tea-cake loaves, please submit the enquiry form below or message us on WhatsApp at least 24 hours ahead (48 hours for 30+ guests).",
      },
      {
        id: "faq-storage",
        question: "How do I keep sourdough fresh in Mumbai's humidity?",
        answer:
          "Keep whole loaves cut-side down in their breathable paper bag for up to 48 hours, or slice and freeze in an airtight zip pouch for up to 3 weeks. Pop frozen slices straight into a toaster or 190°C oven for 4 minutes.",
      },
      {
        id: "faq-delivery",
        question: "Where do you deliver and how does WhatsApp ordering work?",
        answer:
          "Counter pickups on Chapel Road carry zero fees. We also dispatch within 5 km of Bandra West (Khar, Santacruz West, Pali Hill, Bandstand) via Dunzo or Porter for a flat ₹60 packaging and courier fee.",
      },
    ] satisfies FaqItem[],
  },

  visitAndEnquiry: {
    ctaEyebrow: "Celebrations & Studio Catering",
    ctaTitle: "Planning a Bandra brunch, custom cake, or office box drop?",
    ctaSubtitle:
      "Tell us your date and guest count below, or drop into our Chapel Road bakehouse for a warm loaf and pour-over.",
    formTitle: "Catering & Custom Cake Enquiry",
    formSubtitle:
      "Share your event details for a same-day WhatsApp or email quote.",
    occasionOptions: [
      "Celebration Tea Cake / Custom Loaf",
      "Brunch or Housewarming Gathering (10–25 guests)",
      "Studio / Office Pastry Box Drop",
      "Monthly Bread Club Consultation",
    ],
  },

  footer: {
    note: "All loaves and viennoiserie are baked fresh in small batches in Bandra West, Mumbai. Custom celebratory pastry boxes available on 24-hour WhatsApp notice.",
    dietaryNote:
      "Eggless & vegan sourdough bakes are prepared on dedicated stone trays.",
    copyright: "© 2026 Kora Bakehouse · Bandra West, Mumbai",
  },
} as const;

export type SiteConfig = typeof siteConfig;
