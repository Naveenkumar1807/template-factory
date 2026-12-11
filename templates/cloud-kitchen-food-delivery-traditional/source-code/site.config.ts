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
    title: "Virasat Rasoi — Traditional Indian Cloud Kitchen & Food Delivery | New Delhi",
    description:
      "Order slow-cooked copper handi curries, royal kansa thalis, earthen matka dum biryani, and fresh tandoori breads delivered hot across South Delhi. Order directly on WhatsApp or via Swiggy & Zomato.",
    keywords: [
      "Indian cloud kitchen",
      "food delivery New Delhi",
      "royal thali delivery",
      "copper handi dal makhani",
      "awadhi dum biryani",
      "WhatsApp food order",
    ],
    siteUrl: "https://virasatrasoi.example.in",
    locale: "en_IN",
    ogImage: "/images/hero-thali.jpg",
    priceRange: "₹₹",
  },

  navigation: [
    { label: "Today's Spread", href: "#specials" },
    { label: "The Menu", href: "#menu" },
    { label: "Swiggy & Zomato", href: "#order-partners" },
    { label: "Our Craft", href: "#story" },
    { label: "Kitchen & Map", href: "#location" },
  ],

  offersBanner: {
    enabled: true,
    items: [
      {
        id: "offer-1",
        headline: "Direct Kitchen Feast: Flat ₹120 OFF on WhatsApp orders above ₹799",
        subtext: "0% aggregator markup · Packed in earthen kulhads & tin-lined handi boxes",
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
    issueLabel: "VOL. VII · DAILY DISPATCH EDITION",
    headline: "Heirloom Flavours, Simmered Over Slow Charcoal.",
    subheadline:
      "Every copper handi is sealed with whole wheat dough and slow-cooked for hours in our Hauz Khas cloud kitchen. Zero preservatives, hand-pounded spices, delivered piping hot to your table.",
    primaryCta: "Explore Full Menu",
    secondaryCta: "Quick WhatsApp Order",
    featuredDishId: "maharaja-shahi-thali",
    featuredCaption: "Today's Masthead Feature — The Maharaja Kansa Thali (₹495)",
    image: "/images/hero-thali.jpg",
    imageAlt:
      "Overhead editorial view of Virasat Rasoi Maharaja Thali served on a traditional hammered kansa brass platter with dal, paneer curry, saffron pulao, tandoori roti, raita, and gulab jamun",
    dispatchNote: "Fresh batch leaves the tandoor every 20 minutes · South Delhi delivery",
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
    title: "Slow-Cooked Signatures & Combo Feasts",
    description:
      "Curated daily by Master Chef Harbans Lal. Add directly to your WhatsApp basket or jump straight to Swiggy and Zomato.",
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
        imageAlt: "Maharaja Kansa Thali spread with curries, saffron rice, rotis, and gulab jamun",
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
        imageAlt: "Awadhi Dum Biryani served in a rustic earthen clay matka with raita",
        isVeg: false,
      },
    ] as EditorialSpecial[],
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
      imageAlt: "Smoky char-grilled paneer tikka and malai broccoli on cast iron platter",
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
    kicker: "Multi-Channel Ordering",
    title: "Order Direct or via Your Preferred Food App",
    description:
      "Save up to 15% with zero platform markups when ordering directly through our WhatsApp basket, or tap into live rider tracking on Swiggy and Zomato.",
    directPerks: [
      "Zero aggregator commission markup on dish prices",
      "Complimentary earthen kulhad & spill-proof copper-foil sealing",
      "Priority WhatsApp support for spice & Jain-friendly customisations",
    ],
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

  story: {
    kicker: "Kitchen Almanac & Lineage",
    title: "Built Like a Family Rasoi, Engineered for Hot Home Delivery.",
    lead:
      "Most cloud kitchens optimise for microwave speed. Virasat Rasoi begins every morning at 5:30 AM when fresh whole spices are sun-dried, stone-pounded, and tempered in heavy kalai-coated copper vessels.",
    pillars: [
      {
        number: "01",
        title: "Tin-Lined Copper & Clay Pots",
        body: "Acidic heirloom tomatoes and slow-simmered lentils react gently with traditional tin-lined copper handis and unglazed clay matkas, preserving aroma during transit.",
      },
      {
        number: "02",
        title: "60-Minute Fresh Batch Rule",
        body: "Breads are slapped onto glowing tandoor walls only after your order locks in. Curries are held at natural simmering temperatures—never frozen.",
      },
      {
        number: "03",
        title: "Plastic-Minimal Earthen Packaging",
        body: "Biryanis arrive in sealed clay matkas, chaas in baked kulhads, and gravies in leak-proof food-grade kraft tubs lined for clean microwave reheating.",
      },
    ],
    chefQuote:
      "“A great delivery meal should smell like your grandmother opened the kitchen door just as the rider rang your bell.”",
    chefName: "Master Chef Harbans Lal · Culinary Director",
    image: "/images/copper-handi.jpg",
    imageAlt: "Traditional copper handi pots simmering with Dal Makhani and fresh herbs",
  },

  location: {
    kicker: "Cloud Kitchen Hub & Takeaway Counter",
    title: "Delivering Across South Delhi Within 40 Minutes",
    description:
      "Prefer a quick self-pickup on your drive home? Drop by our Hauz Khas dispatch counter—orders placed on WhatsApp are ready for kerbside pickup in 20 minutes.",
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
      { days: "Monday – Friday", time: "11:30 AM – 3:30 PM & 6:30 PM – 11:30 PM" },
      { days: "Saturday – Sunday", time: "11:00 AM – 11:45 PM (All-Day Kitchen)" },
    ],
    instagramHandle: "@virasatrasoi.kitchen",
    instagramUrl: "https://instagram.com/",
  },

  footer: {
    note: "All dishes prepared in a certified kitchen. Jain & low-oil preparations available on WhatsApp request.",
    copyright: "© 2026 Virasat Rasoi Cloud Kitchen. Crafted for Indian Culinary Hospitality.",
  },
};

export type SiteConfig = typeof siteConfig;
