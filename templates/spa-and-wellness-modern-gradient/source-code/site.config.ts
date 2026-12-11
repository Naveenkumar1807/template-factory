export interface TreatmentItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  priceInr: number;
  description: string;
  benefits: string[];
  image: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  duration: string;
  priceInr: number;
  originalPriceInr: number;
  description: string;
  includes: string[];
  featured?: boolean;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
  iconName: "leaf" | "droplets" | "sparkles" | "heart";
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  location: string;
  treatment: string;
  rating: number;
  quote: string;
}

export interface ThemePalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  primary: string;
  secondary: string;
  accent: string;
  btnFrom: string;
  btnTo: string;
  btnText: string;
  orbOne: string;
  orbTwo: string;
  orbThree: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    estYear: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    ogImage: string;
    locale: string;
  };
  theme: {
    defaultMode: "light" | "dark";
    light: ThemePalette;
    dark: ThemePalette;
  };
  navigation: {
    links: { label: string; href: string }[];
    ctaLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightText: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    floatingLabel: string;
    floatingValue: string;
    highlights: string[];
    trustStrip: string[];
    stats: { value: string; label: string }[];
  };
  treatments: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: string[];
    bookCtaLabel: string;
    items: TreatmentItem[];
  };
  packages: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bookCtaLabel: string;
    items: PackageItem[];
  };
  philosophy: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    pillars: PhilosophyPillar[];
  };
  giftVoucher: {
    eyebrow: string;
    title: string;
    description: string;
    cardBrandLabel: string;
    cardTagline: string;
    validityNote: string;
    amountsInr: number[];
    occasions: string[];
    defaultRecipientPlaceholder: string;
    defaultMessagePlaceholder: string;
    ctaLabel: string;
    whatsappPrefix: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLine1: string;
    addressLine2: string;
    cityStatePin: string;
    hours: { days: string; time: string }[];
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    whatsappFloatingLabel: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    directionsLabel: string;
    parkingNote: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    hoursTitle: string;
    connectTitle: string;
    socials: { label: string; href: string }[];
    copyrightOwner: string;
    legalNote: string;
  };
}

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://spa-demo-kappa.vercel.app"
).replace(/\/+$/, "");

export const siteConfig: SiteConfig = {
  brand: {
    name: "Prana & Mist Sanctuary",
    shortName: "Prana & Mist",
    tagline: "Ayurvedic & Modern Holistic Wellness",
    estYear: "Indiranagar · Bengaluru",
  },
  seo: {
    title: "Prana & Mist Sanctuary | Luxury Ayurvedic Spa & Wellness in Bengaluru",
    description:
      "Calm luxury Ayurvedic therapies, botanical facials, hydrotherapy rituals, curated spa packages, and bespoke gift vouchers in Indiranagar, Bengaluru.",
    keywords: [
      "luxury spa bengaluru",
      "ayurvedic wellness indiranagar",
      "shirodhara abhyanga massage",
      "couples spa package india",
      "spa gift voucher",
    ],
    siteUrl: resolvedSiteUrl,
    ogImage: `${resolvedSiteUrl}/images/hero-sanctuary.jpg`,
    locale: "en_IN",
  },
  theme: {
    defaultMode: "light",
    light: {
      bg: "#F6F1EA",
      surface: "#FFFFFF",
      surfaceAlt: "#EDE3D6",
      text: "#1D1714",
      muted: "#524841",
      primary: "#9B3D23",
      secondary: "#C68360",
      accent: "#7C2E19",
      btnFrom: "#9B3D23",
      btnTo: "#C66B49",
      btnText: "#FFFDF9",
      orbOne: "#F6D5C3",
      orbTwo: "#ECDAD3",
      orbThree: "#F4E6CE",
    },
    dark: {
      bg: "#130F0E",
      surface: "#1C1614",
      surfaceAlt: "#221A18",
      text: "#F7F0E8",
      muted: "#C7BBB2",
      primary: "#EE9879",
      secondary: "#E2B093",
      accent: "#F5B89E",
      btnFrom: "#EC9B7B",
      btnTo: "#C86747",
      btnText: "#140E0C",
      orbOne: "#4E261B",
      orbTwo: "#341D25",
      orbThree: "#3B281B",
    },
  },
  navigation: {
    links: [
      { label: "Rituals", href: "#treatments" },
      { label: "Packages", href: "#packages" },
      { label: "Philosophy", href: "#philosophy" },
      { label: "Gift Vouchers", href: "#gift-vouchers" },
      { label: "Visit Us", href: "#visit" },
    ],
    ctaLabel: "Book on WhatsApp",
  },
  hero: {
    eyebrow: "Calm Luxury Sanctuary · Indiranagar, Bengaluru",
    headline: "Restore stillness with",
    highlightText: "botanical warmth & ancient rhythm",
    description:
      "Step out of city rush into acoustic quietude, hand-beaten copper vessels, wild-harvested Himalayan oils, and unhurried Ayurvedic healing.",
    primaryCta: "Reserve via WhatsApp",
    secondaryCta: "Explore Rituals",
    image: "/images/hero-sanctuary.jpg",
    imageAlt:
      "Calm luxury sanctuary interior with travertine arches, lotus petals in copper vessel, and eucalyptus",
    floatingLabel: "Signature Evening Ritual",
    floatingValue: "Warm Vetiver Abhyanga · 75 min",
    highlights: [
      "Vaidya-guided Ayurvedic rituals",
      "Cold-pressed organic Indian botanicals",
      "Private hydro-steam & couple suites",
      "Complimentary tulsi tea courtyard",
    ],
    trustStrip: [
      "Single-Origin Kerala Oils",
      "Soundproof Private Suites",
      "Warm Brass & Copper Vessels",
      "30-Min Unhurried Lounge Buffer",
    ],
    stats: [
      { value: "4.9 / 5", label: "Guest serenity rating" },
      { value: "100%", label: "Cold-pressed pure oils" },
      { value: "9 Suites", label: "Private sanctuary rooms" },
    ],
  },
  treatments: {
    eyebrow: "Curated Therapies",
    title: "Signature Rituals & Therapies",
    subtitle:
      "Filter by modality or glide through our restorative rituals. Every session opens with a warm herbal foot soak and tailored dosha consultation.",
    categories: ["All", "Ayurvedic", "Bodywork", "Facial Rituals", "Hydrotherapy"],
    bookCtaLabel: "Reserve This Ritual",
    items: [
      {
        id: "royal-abhyanga",
        title: "Kairali Warm Abhyanga",
        category: "Ayurvedic",
        duration: "75 mins",
        priceInr: 4200,
        description:
          "Synchronized rhythmic strokes using heated sesame, ashwagandha, and vetiver infusions to melt deep muscular fatigue and balance vata.",
        benefits: ["Deep nervous system calm", "Improved lymphatic flow", "Joint suppleness"],
        image: "/images/treatment-abhyanga.jpg",
        gradientFrom: "#7D3622",
        gradientTo: "#C98368",
      },
      {
        id: "moonlight-shirodhara",
        title: "Moonlight Shirodhara",
        category: "Ayurvedic",
        duration: "60 mins",
        priceInr: 4800,
        description:
          "A continuous, warm stream of brahmi and sandalwood oil poured gently over the third-eye point to quiet mental chatter and invite deep sleep.",
        benefits: ["Relieves screen fatigue", "Supports deeper sleep", "Calms cortisol levels"],
        image: "/images/treatment-shirodhara.jpg",
        gradientFrom: "#69412D",
        gradientTo: "#BD8E72",
      },
      {
        id: "himalayan-deep-tissue",
        title: "Himalayan Cedar Deep Release",
        category: "Bodywork",
        duration: "90 mins",
        priceInr: 5400,
        description:
          "Targeted myofascial pressure paired with warm basalt stones and cedarwood balm to release chronic neck, shoulder, and lower-back tension.",
        benefits: ["Targeted knot release", "Posture recovery", "Warm stone comfort"],
        image: "/images/treatment-bodywork.jpg",
        gradientFrom: "#3C312B",
        gradientTo: "#8A776C",
      },
      {
        id: "saffron-kumkumadi-facial",
        title: "Kashmiri Saffron Luminance Facial",
        category: "Facial Rituals",
        duration: "60 mins",
        priceInr: 4500,
        description:
          "Lymphatic kansa-wand sculpting with pure Pampore saffron, rosehip, and lotus nectar for luminous, deeply hydrated glass skin.",
        benefits: ["Kansa wand lifting", "Brightens dull tone", "Zero harsh actives"],
        image: "/images/treatment-facial.jpg",
        gradientFrom: "#A84A2F",
        gradientTo: "#DF9C81",
      },
      {
        id: "rose-oudh-hammam",
        title: "Kannauj Rose & Steam Hammam",
        category: "Hydrotherapy",
        duration: "75 mins",
        priceInr: 5100,
        description:
          "Eucalyptus mist bath followed by an almond-cardamom exfoliation and warm rosewater drench inside our private marble hydro suite.",
        benefits: ["Silky skin renewal", "Sinus & breath clarity", "Detoxifying steam"],
        image: "/images/treatment-hydro.jpg",
        gradientFrom: "#5A3D38",
        gradientTo: "#A97D75",
      },
      {
        id: "sound-bath-float",
        title: "Tibetan Bowl & Magnesium Soak",
        category: "Hydrotherapy",
        duration: "60 mins",
        priceInr: 3900,
        description:
          "Mineral-rich warm magnesium tub immersion accompanied by live harmonic singing bowls to reset overstimulated senses.",
        benefits: ["Muscle recovery", "Sensory stillness", "Acoustic relaxation"],
        image: "/images/treatment-sound.jpg",
        gradientFrom: "#463932",
        gradientTo: "#948175",
      },
    ],
  },
  packages: {
    eyebrow: "Unhurried Immersions",
    title: "Curated Wellness Packages",
    subtitle:
      "Thoughtfully paced multi-hour escapes designed for solo renewal, milestone celebrations, and shared quietude.",
    bookCtaLabel: "Book Package",
    items: [
      {
        id: "monsoon-renewal",
        name: "Monsoon Renewal Half-Day",
        badge: "Guest Favourite",
        duration: "2.5 Hours",
        priceInr: 7900,
        originalPriceInr: 9500,
        description:
          "An enveloping warm-oil sanctuary sequence created to counter humidity fatigue, sluggish circulation, and urban burnout.",
        includes: [
          "60-min Warm Abhyanga massage",
          "45-min Saffron Luminance facial",
          "30-min Herbal steam & mist shower",
          "Spiced tulsi-ginger infusion & fruit platter",
        ],
        featured: true,
      },
      {
        id: "executive-reset",
        name: "Executive Stillness Reset",
        duration: "2 Hours",
        priceInr: 6400,
        originalPriceInr: 7600,
        description:
          "Designed for founders, creatives, and frequent flyers seeking instant neck relief and deep cognitive quiet.",
        includes: [
          "60-min Himalayan Cedar Deep Release",
          "45-min Moonlight Shirodhara",
          "15-min Cooling rose-water eye compress",
          "Ashwagandha almond latte in the lounge",
        ],
      },
      {
        id: "couples-escape",
        name: "Sattva Couple's Private Suite",
        badge: "Private Suite",
        duration: "3 Hours",
        priceInr: 14500,
        originalPriceInr: 17200,
        description:
          "A candlelit private wing for two featuring side-by-side therapists, copper soaking tub, and unhurried lounge tea.",
        includes: [
          "75-min Side-by-side Aromatherapy massage",
          "45-min Kannauj Rose & Cardamom polish",
          "40-min Private floral milk copper bath",
          "Artisanal wellness bento & sparkling kombucha",
        ],
      },
      {
        id: "radiance-bridal",
        name: "Pre-Celebration Glow Ritual",
        duration: "3.5 Hours",
        priceInr: 11800,
        originalPriceInr: 13800,
        description:
          "A luminous head-to-toe polish and kansa facial choreography for brides, grooms, and festive occasions.",
        includes: [
          "60-min Kashmiri Saffron & Kansa facial",
          "60-min Sandalwood-turmeric body ubtan",
          "45-min Hydrating rose-quartz body wrap",
          "45-min Nourishing jasmine scalp therapy",
        ],
      },
    ],
  },
  philosophy: {
    eyebrow: "The Sanctuary Ethos",
    title: "Where Indian botanical wisdom meets serene contemporary space",
    description:
      "Every corner of Prana & Mist is acoustically softened, bathed in warm natural light, and scented exclusively with distilled vetiver, sandalwood, and fresh mogra. No harsh fluorescents, no rushed turnovers—just unhurried restoration.",
    image: "/images/botanical-ritual.jpg",
    imageAlt: "Amber apothecary oil bottles, eucalyptus, sandalwood sticks, and copper mortar on travertine stone",
    pillars: [
      {
        title: "Single-Origin Botanicals",
        description:
          "Oils cold-pressed in Kerala and infused in small batches with Kannauj hydrosols and Kashmiri saffron.",
        iconName: "leaf",
      },
      {
        title: "Measured Warmth",
        description:
          "Each treatment room is calibrated for humidity, linen temperature, and ambient acoustic stillness.",
        iconName: "droplets",
      },
      {
        title: "Unhurried Buffer Time",
        description:
          "We leave 30 quiet minutes after every ritual for herbal tea in our sunlit courtyard.",
        iconName: "sparkles",
      },
      {
        title: "Tailored to Your Rhythm",
        description:
          "Pressure, oil blend, and music frequency are adjusted to your comfort before the session begins.",
        iconName: "heart",
      },
    ],
  },
  giftVoucher: {
    eyebrow: "Thoughtful Gifting",
    title: "Send a Calm Luxury Gift Voucher",
    description:
      "Preview your digital or linen-boxed gift voucher below. Ideal for weddings, anniversaries, Diwali, birthdays, or quiet thank-yous across India.",
    cardBrandLabel: "PRANA & MIST · DIGITAL PRIVILEGE",
    cardTagline: "Redeemable across all rituals, packages & botanicals",
    validityNote: "Valid for 12 months · Instant e-voucher or Indiranagar linen gift box",
    amountsInr: [2500, 5000, 10000, 15000],
    occasions: ["Birthday", "Anniversary", "Festive", "Thank You"],
    defaultRecipientPlaceholder: "Aarav & Meera",
    defaultMessagePlaceholder: "Wishing you an unhurried afternoon of stillness and warmth.",
    ctaLabel: "Order Gift Voucher on WhatsApp",
    whatsappPrefix: "Namaste! I would like to purchase a Prana & Mist Gift Voucher.",
  },
  testimonials: {
    eyebrow: "Guest Reflections",
    title: "Words from quiet afternoons",
    subtitle: "Verified experiences shared by patrons who made stillness part of their routine.",
    items: [
      {
        id: "t1",
        guestName: "Ananya Deshmukh",
        location: "Sadashivanagar, Bengaluru",
        treatment: "Moonlight Shirodhara",
        rating: 5,
        quote:
          "The moment you step past the courtyard, the city simply disappears. My Shirodhara therapist had the most calming pace, and I slept eight hours straight that night.",
      },
      {
        id: "t2",
        guestName: "Rohan & Kavya Nair",
        location: "Koramangala, Bengaluru",
        treatment: "Sattva Couple's Suite",
        rating: 5,
        quote:
          "We booked the couple's suite for our anniversary. The rose-cardamom scrub and warm copper bath felt effortlessly luxurious without ever feeling pretentious.",
      },
      {
        id: "t3",
        guestName: "Vikramaditya Rao",
        location: "Indiranagar, Bengaluru",
        treatment: "Executive Stillness Reset",
        rating: 5,
        quote:
          "Cleanest spa space in Bengaluru. No loud chatter, thoughtful warm towels, and the cedar deep release genuinely fixed weeks of travel stiffness.",
      },
    ],
  },
  contact: {
    eyebrow: "Visit the Sanctuary",
    title: "Find your quiet corner in Indiranagar",
    subtitle:
      "Walk-ins are welcome based on suite availability, though we recommend reserving 24 hours ahead for weekends and couple suites.",
    addressLine1: "No. 418, 100 Feet Road, HAL 2nd Stage",
    addressLine2: "Above Courtyard Botanicals, Indiranagar",
    cityStatePin: "Bengaluru, Karnataka 560038",
    hours: [
      { days: "Monday – Friday", time: "10:00 AM – 9:00 PM" },
      { days: "Saturday – Sunday", time: "9:00 AM – 9:30 PM" },
    ],
    // Replace the placeholder phone and WhatsApp numbers below with your own business number before publishing.
    phoneDisplay: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    email: "concierge@pranaandmist.example",
    whatsappNumber: "910000000000",
    whatsappDefaultMessage:
      "Namaste Prana & Mist! I would like to enquire about booking a spa ritual.",
    whatsappFloatingLabel: "Chat on WhatsApp",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Indiranagar+100+Feet+Road+Bengaluru&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru",
    directionsLabel: "Open in Google Maps",
    parkingNote: "Complimentary valet parking available at the 12th Main corner gate.",
  },
  footer: {
    description:
      "A contemporary Ayurvedic and holistic wellness sanctuary crafted for calm luxury, botanical purity, and unhurried restoration.",
    quickLinksTitle: "Sanctuary",
    hoursTitle: "Opening Hours",
    connectTitle: "Connect",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      // Replace with your own WhatsApp number in international format (no + or spaces)
      { label: "WhatsApp Concierge", href: "https://wa.me/910000000000" },
      { label: "Google Maps", href: "https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru" },
    ],
    copyrightOwner: "Prana & Mist Sanctuary",
    legalNote: "All prices inclusive of herbal tea service. Taxes as applicable.",
  },
};
