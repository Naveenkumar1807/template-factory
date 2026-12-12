export type SpiceLevel = "Mild" | "Medium" | "Fiery";

export type DishCategory =
  | "Royal Thalis"
  | "Copper Handi Mains"
  | "Dum Biryani"
  | "Tandoor & Breads"
  | "Mithai & Chaas";

export interface DishItem {
  id: string;
  name: string;
  craftNote: string;
  category: DishCategory;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  imageAlt: string;
  isVeg: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  spiceLevel: SpiceLevel;
  serves: string;
  prepTime: string;
}

export interface PromoCode {
  code: string;
  label: string;
  minOrder: number;
  discountAmount?: number;
  discountPercent?: number;
  maxDiscount?: number;
}

export interface OfferBannerItem {
  id: string;
  headline: string;
  subtext: string;
  code: string;
}

export interface EditorialSpecial {
  id: string;
  dishId: string;
  editionTag: string;
  title: string;
  subtitle: string;
  story: string;
  price: number;
  originalPrice: number;
  image: string;
  imageAlt: string;
  isVeg: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  dishId?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  neighbourhood: string;
  dishOrdered: string;
  channel: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  featured?: boolean;
  singlePrice: number;
  weeklyPrice: number;
  singleUnitLabel: string;
  weeklyUnitLabel: string;
  weeklySavingsNote: string;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: "Virasat Rasoi",
    monogram: "VR",
    subtitle: "Heritage Cloud Kitchen & Tiffin House",
    tagline: "Slow-Cooked Copper Handi, Charcoal Dum & Royal Thalis",
    established: "Est. 2019 · Hauz Khas, New Delhi",
    fssaiNumber: "13324009001842",
    kitchenStatus: "Kitchen Open · Hot Dispatch in 35–45 mins",
    hoursShort: "11:00 AM – 11:30 PM Daily",
  },

  theme: {
    defaultMode: "light" as "light" | "dark",
    light: {
      canvas: "#FBF7F0",
      surface: "#F4ECE0",
      card: "#FFFFFF",
      ink: "#1F1612",
      muted: "#66564C",
      hairline: "#E3D7C7",
      crimson: "#B92B27",
      brass: "#C57B14",
      leaf: "#2E6F40",
      copper: "#8C3D26",
    },
    dark: {
      canvas: "#130F0D",
      surface: "#1D1714",
      card: "#261E1A",
      ink: "#F7F1E8",
      muted: "#B2A398",
      hairline: "#352A24",
      crimson: "#E85D4A",
      brass: "#E5A93B",
      leaf: "#4ADE80",
      copper: "#D47B5A",
    },
  },

  seo: {
    title:
      "Virasat Rasoi — Traditional Indian Cloud Kitchen & Food Delivery | New Delhi",
    description:
      "Order slow-cooked copper handi curries, royal kansa thalis, earthen matka dum biryani, and fresh tandoori breads delivered hot across South Delhi. Order directly on WhatsApp or via Swiggy & Zomato.",
    keywords: [
      "Indian cloud kitchen",
      "food delivery New Delhi",
      "royal thali delivery",
      "copper handi dal makhani",
      "awadhi dum biryani",
      "WhatsApp food order",
      "corporate tiffin New Delhi",
    ],
    siteUrl: "https://virasatrasoi.example.in",
    locale: "en_IN",
    ogImage: "/images/hero-thali.jpg",
    priceRange: "₹₹",
  },

  navigation: [
    { label: "Specials", href: "#specials" },
    { label: "Menu", href: "#menu" },
    { label: "Our Craft", href: "#process" },
    { label: "Feast Plans", href: "#pricing" },
    { label: "Catering & Map", href: "#enquiry" },
  ],

  navCta: {
    label: "Party & Tiffin",
    href: "#enquiry",
  },

  offersBanner: {
    enabled: true,
    items: [
      {
        id: "offer-1",
        headline:
          "Direct Kitchen Feast: Flat ₹120 OFF on WhatsApp orders above ₹799",
        subtext:
          "0% aggregator markup · Packed in earthen kulhads & tin-lined handi boxes",
        code: "RASOI120",
      },
      {
        id: "offer-2",
        headline: "First Direct Order: 15% OFF up to ₹150 (min. order ₹399)",
        subtext: "Freshly churned masala chaas included on thali combos",
        code: "FIRST15",
      },
    ] as OfferBannerItem[],
  },

  promoCodes: [
    {
      code: "RASOI120",
      label: "Flat ₹120 OFF on orders ₹799+",
      minOrder: 799,
      discountAmount: 120,
    },
    {
      code: "FIRST15",
      label: "15% OFF up to ₹150 on orders ₹399+",
      minOrder: 399,
      discountPercent: 15,
      maxDiscount: 150,
    },
  ] as PromoCode[],

  hero: {
    headline: "Heirloom Flavours, Simmered Over Slow Charcoal.",
    subheadline:
      "Every copper handi is sealed with whole wheat dough and slow-cooked in our Hauz Khas rasoi—delivered piping hot across South Delhi with zero preservatives.",
    primaryCta: "Explore the Menu",
    secondaryCta: "Order on WhatsApp",
    image: "/images/hero-thali.jpg",
    imageAlt:
      "Overhead view of Virasat Rasoi Maharaja Thali served on a traditional hammered kansa brass platter with dal, paneer curry, saffron pulao, tandoori roti, raita, and gulab jamun",
  },

  trustStrip: {
    highlights: [
      { label: "FSSAI Certified Kitchen", value: "Reg. 13324009001842" },
      { label: "Hot Dispatch Window", value: "35–45 Mins South Delhi" },
      { label: "Direct Ordering Perk", value: "Zero Aggregator Markup" },
    ],
    partners: [
      {
        name: "Swiggy",
        rating: "4.6 ★",
        reviews: "1,800+ ratings",
        url: "https://www.swiggy.com/",
      },
      {
        name: "Zomato",
        rating: "4.7 ★",
        reviews: "Hygiene audited",
        url: "https://www.zomato.com/",
      },
    ],
  },

  marqueeItems: [
    "24-HOUR CHARCOAL DAL MAKHANI",
    "EARTHEN MATKA DUM BIRYANI",
    "STONE-GROUND KASHMIRI SPICES",
    "ZERO ARTIFICIAL COLOURS OR PRESERVATIVES",
    "CULTURED BILONA DESI GHEE",
    "DIRECT WHATSAPP DISPATCH · ZERO MARKUP",
  ],

  specialsSection: {
    kicker: "Chef's Editorial Spread",
    title: "Signature Thalis & Slow-Cooked Feasts",
    description:
      "Curated daily by Master Chef Harbans Lal. Add directly to your WhatsApp basket or order through Swiggy and Zomato.",
    items: [
      {
        id: "special-thali",
        dishId: "maharaja-shahi-thali",
        editionTag: "House Classic · Save ₹85",
        title: "The Maharaja Kansa Thali",
        subtitle: "Complete 8-item ceremonial meal for one hearty appetite",
        story:
          "24-hour Dal Virasat, Paneer Lababdar, Subz Pulao, 2 Ghee Tandoori Rotis, Burhani Raita, Aamras Chutney, Papad, and Warm Gulab Jamun.",
        price: 495,
        originalPrice: 580,
        image: "/images/hero-thali.jpg",
        imageAlt:
          "Maharaja Kansa Thali spread with curries, saffron rice, rotis, and gulab jamun",
        isVeg: true,
      },
      {
        id: "special-biryani",
        dishId: "awadhi-dum-biryani-matka",
        editionTag: "Sealed Earthen Matka",
        title: "Awadhi Zafrani Dum Biryani",
        subtitle: "Saffron-kissed aged basmati steamed under atta purdah",
        story:
          "Layered with rose water, crispy birista onions, roasted cashews, and house garam masala. Served in a reusable clay pot with smoky garlic raita.",
        price: 440,
        originalPrice: 490,
        image: "/images/dum-biryani.jpg",
        imageAlt:
          "Awadhi Dum Biryani served in a rustic earthen clay matka with raita",
        isVeg: false,
      },
      {
        id: "special-butter-chicken",
        dishId: "purani-dilli-butter-chicken",
        editionTag: "Old Delhi Charcoal Recipe",
        title: "Purani Dilli Murgh Makhani",
        subtitle: "Tandoor-charred tikka simmered in heirloom tomato velvet",
        story:
          "Marinated overnight in hung curd and Kashmiri chilli, roasted over live coals, and finished with hand-churned bilona white butter and toasted kasuri methi.",
        price: 445,
        originalPrice: 495,
        image: "/images/butter-chicken.jpg",
        imageAlt:
          "Old Delhi Butter Chicken served in a hammered copper kadai with flaky lachha paratha",
        isVeg: false,
      },
    ] as EditorialSpecial[],
  },

  menuSection: {
    kicker: "Daily Kitchen Menu",
    title: "Craft Your Feast & Order via WhatsApp",
    subtitle:
      "Every dish is cooked fresh to order. Filter by category, pure vegetarian, or kitchen bestsellers.",
  },

  categories: [
    "All",
    "Royal Thalis",
    "Copper Handi Mains",
    "Dum Biryani",
    "Tandoor & Breads",
    "Mithai & Chaas",
  ] as const,

  dishes: [
    {
      id: "maharaja-shahi-thali",
      name: "Maharaja Kansa Thali (Veg)",
      craftNote: "8-Course Traditional Platter",
      category: "Royal Thalis",
      price: 495,
      originalPrice: 580,
      description:
        "Dal Virasat, Paneer Lababdar, Jeera Pulao, 2 Ghee Tandoori Rotis, Boondi Raita, Mango Chutney, Roasted Papad & 1 Gulab Jamun.",
      image: "/images/hero-thali.jpg",
      imageAlt: "Vegetarian Maharaja Thali on hammered brass platter",
      isVeg: true,
      isBestseller: true,
      isChefSpecial: true,
      spiceLevel: "Medium",
      serves: "Serves 1–2",
      prepTime: "20 mins",
    },
    {
      id: "dastarkhwan-nonveg-thali",
      name: "Nizam-e-Dastarkhwan Thali",
      craftNote: "Royal Non-Veg Feast",
      category: "Royal Thalis",
      price: 595,
      originalPrice: 680,
      description:
        "Purani Dilli Butter Chicken, Mutton Rogan Josh, Dal Virasat, 1 Lachha Paratha, 1 Garlic Naan, Saffron Pulao, Raita & Kesar Rasmalai.",
      image: "/images/butter-chicken.jpg",
      imageAlt: "Butter chicken and flaky lachha paratha platter",
      isVeg: false,
      isBestseller: true,
      spiceLevel: "Medium",
      serves: "Serves 1–2",
      prepTime: "25 mins",
    },
    {
      id: "dal-virasat-handi",
      name: "24-Hour Charcoal Dal Virasat",
      craftNote: "Slow Copper Handi Simmer",
      category: "Copper Handi Mains",
      price: 345,
      description:
        "Whole black urad simmered overnight on dying wood embers with vine-ripened tomato puree, hand-churned white butter, and smoky kasuri methi.",
      image: "/images/copper-handi.jpg",
      imageAlt: "Dal Makhani and Paneer Makhani in hammered copper handi pots",
      isVeg: true,
      isBestseller: true,
      spiceLevel: "Mild",
      serves: "Serves 2",
      prepTime: "15 mins",
    },
    {
      id: "paneer-lababdar-handi",
      name: "Malai Paneer Lababdar",
      craftNote: "Char-Roasted Cottage Cheese",
      category: "Copper Handi Mains",
      price: 375,
      description:
        "House-churned malai paneer tossed in velvety cashew-tomato gravy scented with green cardamom, charred bell peppers, and ginger juliennes.",
      image: "/images/copper-handi.jpg",
      imageAlt: "Creamy Paneer Lababdar in traditional copper vessel",
      isVeg: true,
      spiceLevel: "Medium",
      serves: "Serves 2",
      prepTime: "18 mins",
    },
    {
      id: "purani-dilli-butter-chicken",
      name: "Purani Dilli Murgh Makhani",
      craftNote: "Charcoal Tikka & Cultured Makhan",
      category: "Copper Handi Mains",
      price: 445,
      description:
        "Tandoor-roasted chicken thighs folded into a tangy heirloom tomato reduction finished with bilona white butter and toasted fenugreek.",
      image: "/images/butter-chicken.jpg",
      imageAlt: "Old Delhi Butter Chicken in hammered copper kadai",
      isVeg: false,
      isBestseller: true,
      isChefSpecial: true,
      spiceLevel: "Mild",
      serves: "Serves 2",
      prepTime: "20 mins",
    },
    {
      id: "pindi-chole-amritsari-kulcha",
      name: "Pindi Chole & 2 Amritsari Kulchas",
      craftNote: "Tea-Infused Chickpeas & Crisp Kulcha",
      category: "Copper Handi Mains",
      price: 330,
      description:
        "Dark spiced Rawalpindi chole slow-cooked with anardana and dry ginger, served with two ghee-slathered stuffed potato kulchas and imli chutney.",
      image: "/images/chole-kulcha.jpg",
      imageAlt: "Pindi Chole in dark terracotta bowl with crisp Amritsari kulchas",
      isVeg: true,
      isBestseller: true,
      spiceLevel: "Fiery",
      serves: "Serves 1–2",
      prepTime: "20 mins",
    },
    {
      id: "awadhi-dum-biryani-matka",
      name: "Awadhi Murgh Dum Matka Biryani",
      craftNote: "Atta-Sealed Earthen Pot",
      category: "Dum Biryani",
      price: 440,
      originalPrice: 490,
      description:
        "Fragrant aged basmati layered with marinated chicken, Kashmiri saffron milk, mint, and fried onions. Served with roasted-garlic burhani raita.",
      image: "/images/dum-biryani.jpg",
      imageAlt: "Awadhi Dum Biryani in sealed clay matka with raita",
      isVeg: false,
      isBestseller: true,
      isChefSpecial: true,
      spiceLevel: "Medium",
      serves: "Serves 1–2",
      prepTime: "25 mins",
    },
    {
      id: "subz-jackfruit-dum-biryani",
      name: "Kathal & Subz Zafrani Matka Biryani",
      craftNote: "Tender Jackfruit & Saffron Rice",
      category: "Dum Biryani",
      price: 385,
      description:
        "Young tender jackfruit braised in whole potli spices and steamed on dum with long-grain basmati, rose petals, and saffron. Paired with raita.",
      image: "/images/dum-biryani.jpg",
      imageAlt: "Vegetarian Kathal Dum Biryani in clay matka pot",
      isVeg: true,
      spiceLevel: "Medium",
      serves: "Serves 1–2",
      prepTime: "25 mins",
    },
    {
      id: "bhatti-paneer-tikka-platter",
      name: "Bhatti Paneer Tikka & Broccoli Platter",
      craftNote: "Clay Tandoor Charred Skewers",
      category: "Tandoor & Breads",
      price: 360,
      description:
        "Thick slabs of paneer marinated in hung curd, Kashmiri chilli, and roasted ajwain, skewered beside malai broccoli with mint-coriander chutney.",
      image: "/images/tandoor-platter.jpg",
      imageAlt:
        "Smoky char-grilled paneer tikka and malai broccoli on cast iron platter",
      isVeg: true,
      isChefSpecial: true,
      spiceLevel: "Medium",
      serves: "Serves 2",
      prepTime: "18 mins",
    },
    {
      id: "garlic-naan-lachha-basket",
      name: "Artisanal Tandoori Bread Basket (4 Pcs)",
      craftNote: "Stone-Milled Atta & White Butter",
      category: "Tandoor & Breads",
      price: 220,
      description:
        "Two flaky, multi-layered Lachha Parathas and two blistered Burnt-Garlic Naans brushed with bilona ghee straight from the clay oven.",
      image: "/images/tandoor-platter.jpg",
      imageAlt: "Blistered garlic naan and tandoori breads",
      isVeg: true,
      spiceLevel: "Mild",
      serves: "Serves 2–3",
      prepTime: "12 mins",
    },
    {
      id: "kulhad-gulab-jamun",
      name: "Warm Khoya Gulab Jamun (3 Pcs)",
      craftNote: "Cardamom & Rose Syrup",
      category: "Mithai & Chaas",
      price: 165,
      description:
        "Melt-in-the-mouth khoya and pistachio-stuffed dumplings steeped in warm green-cardamom and saffron rose syrup.",
      image: "/images/mithai-chaas.jpg",
      imageAlt: "Warm Gulab Jamun in hammered brass bowl with pistachios",
      isVeg: true,
      isBestseller: true,
      spiceLevel: "Mild",
      serves: "Serves 1–2",
      prepTime: "10 mins",
    },
    {
      id: "kesar-pista-rasmalai",
      name: "Shahi Kesar Pista Rasmalai (2 Pcs)",
      craftNote: "Chilled Reduced Saffron Milk",
      category: "Mithai & Chaas",
      price: 195,
      description:
        "Feather-light chhena discs soaked overnight in slow-thickened saffron rabri, finished with roasted Iranian pistachios and dried rose petals.",
      image: "/images/kesar-rasmalai.jpg",
      imageAlt: "Chilled Kesar Pista Rasmalai in antique brass katori",
      isVeg: true,
      isChefSpecial: true,
      spiceLevel: "Mild",
      serves: "Serves 1",
      prepTime: "10 mins",
    },
    {
      id: "tadka-masala-chaas",
      name: "Earthen Kulhad Tadka Chaas (2 Cups)",
      craftNote: "Roasted Jeera & Mint",
      category: "Mithai & Chaas",
      price: 130,
      description:
        "Hand-churned curd buttermilk tempered with roasted cumin, Himalayan black salt, crushed mint, and grated ginger in chilled clay kulhads.",
      image: "/images/mithai-chaas.jpg",
      imageAlt: "Two earthen kulhad cups of spiced masala chaas",
      isVeg: true,
      spiceLevel: "Mild",
      serves: "Serves 2",
      prepTime: "5 mins",
    },
  ] as DishItem[],

  cart: {
    currencySymbol: "₹",
    packagingFee: 25,
    deliveryFee: 40,
    freeDeliveryAbove: 599,
    deliverySlots: [
      "Express Hot Dispatch (35–45 mins)",
      "Lunch Window (12:30 PM – 1:30 PM)",
      "Early Dinner (7:00 PM – 8:00 PM)",
      "Prime Dinner (8:30 PM – 9:30 PM)",
    ],
  },

  partners: {
    swiggy: {
      name: "Swiggy",
      badge: "4.6 ★ · 1,800+ Ratings",
      deliveryEta: "30–35 mins",
      highlights: "Swiggy One free delivery · Live GPS rider tracking",
      cta: "Order on Swiggy",
      url: "https://www.swiggy.com/",
    },
    zomato: {
      name: "Zomato",
      badge: "4.7 ★ · Hygiene Audited",
      deliveryEta: "30–40 mins",
      highlights: "Zomato Gold dining perks · Party bulk pre-orders",
      cta: "Order on Zomato",
      url: "https://www.zomato.com/",
    },
  },

  processSection: {
    kicker: "Kitchen Craft & Lineage",
    title: "Built Like a Family Rasoi, Engineered for Hot Delivery.",
    lead: "Every morning at 5:30 AM, whole spices are sun-dried, stone-pounded, and tempered in heavy kalai-coated copper vessels before our tandoor fires are lit.",
    steps: [
      {
        number: "01",
        title: "Stone-Ground Spices",
        body: "Whole Kashmiri chillies, green cardamom, and roasted cumin are milled fresh every morning in small stone batches for vibrant aroma.",
      },
      {
        number: "02",
        title: "Slow Copper Handi",
        body: "Urad lentils and heirloom tomato gravies simmer overnight in tin-lined copper handis over dying charcoal—never rushed in pressure cookers.",
      },
      {
        number: "03",
        title: "Tamper-Proof Eco Pack",
        body: "Biryanis seal in earthen clay matkas, chaas travels in baked kulhads, and curries arrive in spill-proof, tamper-evident kraft boxes.",
      },
      {
        number: "04",
        title: "35-Min Dispatch",
        body: "Tandoori breads hit glowing clay walls only when your order locks in, dispatched via thermal bags straight to your door across South Delhi.",
      },
    ] as ProcessStep[],
    chefQuote:
      "“A great delivery meal should smell like your grandmother opened the kitchen door just as the rider rang your bell.”",
    chefName: "Master Chef Harbans Lal · Culinary Director",
    image: "/images/copper-handi.jpg",
    imageAlt:
      "Traditional hammered copper handi pots simmering with Dal Makhani and fresh herbs",
  },

  gallerySection: {
    kicker: "From the Pass",
    title: "Inside the Kitchen & On Your Table",
    description:
      "Explore our signature dishes and traditional earthen serviceware. Select any plate to inspect it up close or add it straight to your basket.",
    items: [
      {
        id: "gal-thali",
        title: "The Maharaja Kansa Thali",
        category: "Royal Thalis",
        caption:
          "Eight slow-cooked accompaniments plated on traditional hammered kansa bronze.",
        image: "/images/hero-thali.jpg",
        imageAlt:
          "Maharaja Kansa Thali with dal, paneer, saffron rice, tandoori roti, and gulab jamun",
        dishId: "maharaja-shahi-thali",
      },
      {
        id: "gal-handi",
        title: "24-Hour Charcoal Dal Virasat",
        category: "Copper Handi",
        caption:
          "Simmered overnight in tin-lined copper handis with hand-churned bilona butter.",
        image: "/images/copper-handi.jpg",
        imageAlt: "Simmering Dal Makhani and Paneer Lababdar in copper handis",
        dishId: "dal-virasat-handi",
      },
      {
        id: "gal-biryani",
        title: "Atta-Sealed Matka Dum Biryani",
        category: "Dum Biryani",
        caption:
          "Aged basmati steamed with Kashmiri saffron, crispy birista, and rose water inside clay pots.",
        image: "/images/dum-biryani.jpg",
        imageAlt: "Awadhi Dum Biryani in an earthen clay matka with raita",
        dishId: "awadhi-dum-biryani-matka",
      },
      {
        id: "gal-tandoor",
        title: "Bhatti Tandoor Skewers",
        category: "Tandoor & Breads",
        caption:
          "Charred cottage cheese and malai broccoli pulled fresh from glowing clay coals.",
        image: "/images/tandoor-platter.jpg",
        imageAlt: "Char-grilled paneer tikka and broccoli platter",
        dishId: "bhatti-paneer-tikka-platter",
      },
      {
        id: "gal-makhani",
        name: "Purani Dilli Murgh Makhani",
        title: "Purani Dilli Murgh Makhani",
        category: "Copper Handi",
        caption:
          "Smoky tandoori chicken folded into tangy heirloom tomato reduction and flaky lachha paratha.",
        image: "/images/butter-chicken.jpg",
        imageAlt: "Old Delhi Butter Chicken with lachha paratha",
        dishId: "purani-dilli-butter-chicken",
      },
      {
        id: "gal-chole",
        title: "Rawalpindi Chole & Amritsari Kulcha",
        category: "Regional Classics",
        caption:
          "Tea-infused dark chickpeas paired with crisp ghee-brushed stuffed potato kulchas.",
        image: "/images/chole-kulcha.jpg",
        imageAlt: "Pindi Chole served with crisp Amritsari kulchas",
        dishId: "pindi-chole-amritsari-kulcha",
      },
      {
        id: "gal-rasmalai",
        title: "Shahi Kesar Pista Rasmalai",
        category: "Mithai",
        caption:
          "Chhena dumplings steeped overnight in saffron-kissed reduced milk and roasted pistachios.",
        image: "/images/kesar-rasmalai.jpg",
        imageAlt: "Chilled Kesar Pista Rasmalai in antique brass katori",
        dishId: "kesar-pista-rasmalai",
      },
      {
        id: "gal-mithai",
        title: "Warm Gulab Jamun & Kulhad Chaas",
        category: "Mithai & Chaas",
        caption:
          "Cardamom-scented khoya dumplings alongside roasted jeera-mint earthen kulhad buttermilk.",
        image: "/images/mithai-chaas.jpg",
        imageAlt: "Warm Gulab Jamun and spiced masala chaas in earthen kulhads",
        dishId: "kulhad-gulab-jamun",
      },
    ] as GalleryItem[],
  },

  testimonialsSection: {
    kicker: "Diner Notes",
    title: "Loved Across South Delhi Dining Tables",
    description:
      "Real feedback from families, hostesses, and late-night teams who order from our Hauz Khas kitchen every week.",
    items: [
      {
        id: "rev-1",
        quote:
          "The atta-sealed matka biryani still puffed out saffron steam when we cracked the crust in GK-II. Easily the closest thing to home-cooked Awadhi dastarkhwan delivery in Delhi.",
        name: "Meera & Kabir Sethi",
        neighbourhood: "Greater Kailash II",
        dishOrdered: "Awadhi Murgh Dum Matka Biryani",
        channel: "Direct WhatsApp Order",
        rating: 5,
      },
      {
        id: "rev-2",
        quote:
          "We switched our studio lunches to Virasat Rasoi's Weekly Corporate Tiffin plan. Zero plastic grease, rotis stay soft, and the 24-hour Dal Virasat has genuine charcoal depth.",
        name: "Rohan Malhotra",
        neighbourhood: "Hauz Khas Enclave",
        dishOrdered: "Corporate Executive Tiffin",
        channel: "Weekly Tiffin Subscriber",
        rating: 5,
      },
      {
        id: "rev-3",
        quote:
          "Hosted 18 guests for Diwali dinner with zero stress. Chef Harbans customised two Jain-friendly paneer handis and the Family Feast boxes arrived piping hot 10 minutes early.",
        name: "Ananya Deshmukh",
        neighbourhood: "Panchsheel Park",
        dishOrdered: "Royal Family Feast Box",
        channel: "Party Catering Order",
        rating: 5,
      },
      {
        id: "rev-4",
        quote:
          "Their Pindi Chole and Amritsari Kulcha actually stay crisp inside the kraft box, and the kulhad chaas arrives chilled with real roasted jeera. Better value ordering directly on WhatsApp.",
        name: "Vikramaditya Nair",
        neighbourhood: "Vasant Vihar",
        dishOrdered: "Pindi Chole & Kulcha Combo",
        channel: "Direct WhatsApp Order",
        rating: 5,
      },
    ] as TestimonialItem[],
  },

  pricingSection: {
    kicker: "Feast Boxes & Tiffin Subscriptions",
    title: "Family Feast Boxes & Corporate Tiffin Plans",
    description:
      "Switch between one-time celebrations and recurring weekday meal plans. Every plan can be tailored for Veg, Non-Veg, or Jain preferences.",
    singleToggleLabel: "Single Meal / Party Box",
    weeklyToggleLabel: "Weekly Tiffin (5 Days)",
    weeklyBadgeNote: "Save up to 18%",
    plans: [
      {
        id: "plan-executive",
        name: "Solo Ghar-Ka-Khana Tiffin",
        subtitle: "Balanced homestyle thali for 1 person",
        singlePrice: 360,
        weeklyPrice: 1550,
        singleUnitLabel: "per meal box",
        weeklyUnitLabel: "for 5 weekday lunches",
        weeklySavingsNote: "Saves ₹250 vs daily single boxes",
        description:
          "Ideal for busy professionals and students seeking slow-simmered lentils, seasonal sabzi, and fresh phulkas without restaurant heaviness.",
        features: [
          "1 Copper Handi Dal + 1 Seasonal Curry",
          "3 Ghee Phulkas or 2 Tandoori Rotis + Jeera Rice",
          "House Boondi Raita & Pickled Onion",
          "Free South Delhi weekday lunch slot",
        ],
        ctaLabel: "Reserve Solo Plan",
      },
      {
        id: "plan-family-feast",
        name: "Royal Family Feast Box",
        subtitle: "Generous 4-person celebratory spread",
        badge: "Most Popular",
        featured: true,
        singlePrice: 1690,
        weeklyPrice: 7200,
        singleUnitLabel: "per family box (serves 4)",
        weeklyUnitLabel: "for 5 family dinners",
        weeklySavingsNote: "Saves ₹1,250 on weekly family dinners",
        description:
          "Our signature weekend and weeknight table spread—complete with starters, slow-cooked handi mains, biryani pot, artisanal breads, and mithai.",
        features: [
          "2 Handi Mains (Veg or Mix) + 24-Hr Dal Virasat",
          "1 Sealed Clay Matka Dum Biryani + Burhani Raita",
          "8 Artisanal Naans & Lachha Parathas",
          "4 Warm Gulab Jamuns & Complimentary Kulhad Chaas",
        ],
        ctaLabel: "Book Family Feast",
      },
      {
        id: "plan-corporate",
        name: "Studio & Corporate Tiffin Desk",
        subtitle: "Team lunch dispatch for 8–25 members",
        singlePrice: 2850,
        weeklyPrice: 12400,
        singleUnitLabel: "per 8-person team box",
        weeklyUnitLabel: "per week (Mon–Fri for 8)",
        weeklySavingsNote: "Includes dedicated GST invoicing",
        description:
          "Individually labelled, tamper-proof executive boxes or buffet-style handi warmers delivered reliably before 1:00 PM for design studios and offices.",
        features: [
          "Custom Veg / Non-Veg / Jain split per team member",
          "Guaranteed 12:30 PM – 1:00 PM dispatch window",
          "Eco-compostable cutlery & spill-proof kraft trays",
          "Priority WhatsApp coordinator & GST invoice",
        ],
        ctaLabel: "Enquire for Team",
      },
    ] as PricingPlan[],
  },

  faqSection: {
    kicker: "Kitchen Policies & Answers",
    title: "Frequently Asked Questions",
    description:
      "Everything you need to know about our spice levels, Jain customisations, packaging, and South Delhi delivery slots.",
    items: [
      {
        id: "faq-1",
        question:
          "How is ordering directly on WhatsApp different from Swiggy or Zomato?",
        answer:
          "Our menu prices on WhatsApp carry zero aggregator markup, and you can apply direct codes like RASOI120 or FIRST15. You also get direct kitchen notes for Jain preparations, spice tweaks, or exact delivery timings. Of course, you can still order anytime on Swiggy and Zomato if you prefer live rider GPS tracking.",
      },
      {
        id: "faq-2",
        question: "Do you offer Jain (no onion, no garlic) or low-oil meals?",
        answer:
          "Yes. Because we finish each handi portion fresh to order rather than serving pre-mixed frozen bases, our chefs prepare dedicated Jain gravies for Paneer Lababdar, Dal Virasat (on prior request), and Subz Pulao. Just mention 'Jain preparation' in the WhatsApp basket notes or enquiry form.",
      },
      {
        id: "faq-3",
        question: "Which areas of New Delhi do you deliver to directly?",
        answer:
          "Direct express riders cover Hauz Khas, Green Park, Safdarjung Enclave, Malviya Nagar, Panchsheel Park, Greater Kailash I & II, Vasant Vihar, and Saket within 35–45 minutes. For bulk party catering or corporate tiffins across Gurugram, Noida, or Central Delhi, we arrange dedicated temperature-controlled van dispatch.",
      },
      {
        id: "faq-4",
        question: "Are the clay matkas and kraft containers microwave safe?",
        answer:
          "Yes. Our curries arrive in food-grade, BPA-free kraft containers lined for clean microwave reheating (remove the foil seal first). Our biryanis arrive in kiln-fired unglazed earthen matkas—you can reheat them gently in an oven or scoop directly onto plates.",
      },
      {
        id: "faq-5",
        question:
          "How much notice do you need for house parties or corporate tiffin plans?",
        answer:
          "For Family Feast Boxes (up to 12 guests), 2 hours notice on the same day is sufficient. For house parties of 15–80 guests or recurring Corporate Tiffin subscriptions, please submit the enquiry form at least 24 hours in advance so we can lock in fresh spice milling and tandoor scheduling.",
      },
      {
        id: "faq-6",
        question: "Can I adjust the spice level of signature dishes?",
        answer:
          "Absolutely. Every dish lists its default spice profile (Mild, Medium, or Fiery). You can request mild children-friendly butter chicken or extra green-chilli tadka in your WhatsApp order notes at no extra charge.",
      },
    ] as FaqItem[],
  },

  enquirySection: {
    kicker: "Party Catering, Corporate Tiffins & Kitchen Hub",
    title: "Plan a Feast or Visit Our Dispatch Counter",
    description:
      "Hosting a family celebration, housewarming, or office lunch? Send your requirements below for a custom tasting menu and instant quote—or check our Hauz Khas kitchen map for express pickup.",
    eventTypes: [
      "Family House Party (10–40 Guests)",
      "Corporate Tiffin Subscription",
      "Festive / Puja Thali Bulk Order",
      "Weekend Family Feast Box",
    ],
    serviceableAreas: [
      "Hauz Khas",
      "Green Park",
      "Safdarjung Enclave",
      "Malviya Nagar",
      "Panchsheel Park",
      "Greater Kailash I & II",
      "Vasant Vihar",
      "Saket",
    ],
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Hauz+Khas+Village+New+Delhi+110016&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=Hauz+Khas+New+Delhi+110016",
  },

  contact: {
    whatsappNumber: "919811045678",
    whatsappDisplay: "+91 98110 45678",
    defaultWhatsappMessage:
      "Namaste Virasat Rasoi! I would like to place a food delivery order or ask about today's thali specials.",
    phone: "+91 11 4109 8230",
    email: "orders@virasatrasoi.example.in",
    addressLines: [
      "Ground Floor, Plot 14, Aurobindo Marg",
      "Hauz Khas, New Delhi — 110016",
    ],
    hours: [
      {
        days: "Monday – Friday",
        time: "11:30 AM – 3:30 PM & 6:30 PM – 11:30 PM",
      },
      {
        days: "Saturday – Sunday",
        time: "11:00 AM – 11:45 PM (All-Day Kitchen)",
      },
    ],
    instagramHandle: "@virasatrasoi.kitchen",
    instagramUrl: "https://instagram.com/",
  },

  footer: {
    note: "All dishes prepared fresh in a certified cloud kitchen. Jain & low-oil preparations available on WhatsApp request.",
    copyright:
      "© 2026 Virasat Rasoi Cloud Kitchen. Crafted for Indian Culinary Hospitality.",
  },
};

export type SiteConfig = typeof siteConfig;
