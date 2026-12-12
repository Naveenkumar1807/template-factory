export interface TreatmentItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  priceInr: number;
  couplePriceInr: number;
  description: string;
  ritualNotes: string;
  botanicals: string[];
  benefits: string[];
  idealFor: string;
  image: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  durationLabel: string;
  description: string;
  detail: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  span: "lead" | "tall" | "wide" | "square";
}

export interface PackageItem {
  id: string;
  name: string;
  badge?: string;
  duration: string;
  soloPriceInr: number;
  soloOriginalPriceInr: number;
  couplePriceInr: number;
  coupleOriginalPriceInr: number;
  description: string;
  includes: string[];
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  location: string;
  treatment: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrustItem {
  label: string;
  detail: string;
}

export interface ThemePalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  surfaceCream: string;
  footerBg: string;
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
    locationTag: string;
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
    ctaHref: string;
  };
  hero: {
    headline: string;
    highlightText: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  trustStrip: TrustItem[];
  treatments: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: string[];
    bookCtaLabel: string;
    detailCtaLabel: string;
    items: TreatmentItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    captionTitle: string;
    captionOrigin: string;
    steps: ProcessStep[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    frames: GalleryFrame[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  packages: {
    eyebrow: string;
    title: string;
    subtitle: string;
    soloLabel: string;
    coupleLabel: string;
    bookCtaLabel: string;
    whatsappCtaLabel: string;
    items: PackageItem[];
  };
  giftVoucher: {
    eyebrow: string;
    title: string;
    description: string;
    cardBrandLabel: string;
    cardTagline: string;
    validityNote: string;
    soloModeLabel: string;
    coupleModeLabel: string;
    amountsInr: number[];
    occasions: string[];
    defaultRecipientPlaceholder: string;
    defaultMessagePlaceholder: string;
    prefillCtaLabel: string;
    whatsappCtaLabel: string;
    whatsappPrefix: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  enquiryForm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    timeSlots: string[];
    enquiryTypes: { value: "ritual" | "package" | "voucher"; label: string }[];
    submitLabel: string;
    whatsappSubmitLabel: string;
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
    tagline: "Ayurvedic & Holistic Wellness Sanctuary",
    locationTag: "Indiranagar, Bengaluru",
  },
  seo: {
    title: "Prana & Mist Sanctuary | Luxury Ayurvedic Spa & Wellness in Bengaluru",
    description:
      "Calm luxury Ayurvedic therapies, botanical facials, hydrotherapy rituals, curated day-ritual packages, and bespoke gift vouchers in Indiranagar, Bengaluru.",
    keywords: [
      "luxury spa bengaluru",
      "ayurvedic wellness indiranagar",
      "shirodhara abhyanga massage",
      "couples spa package india",
      "spa gift voucher bengaluru",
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
      surfaceCream: "#FAF6F0",
      footerBg: "#EAE0D3",
      text: "#1D1714",
      muted: "#524841",
      primary: "#B4533C",
      secondary: "#C97D66",
      accent: "#8F3924",
      btnFrom: "#B4533C",
      btnTo: "#9A3F2A",
      btnText: "#FFFDF9",
      orbOne: "#F6D5C3",
      orbTwo: "#ECDAD3",
      orbThree: "#F4E6CE",
    },
    dark: {
      bg: "#130F0E",
      surface: "#1C1614",
      surfaceAlt: "#221A18",
      surfaceCream: "#251D1A",
      footerBg: "#0D0A09",
      text: "#F7F0E8",
      muted: "#C7BBB2",
      primary: "#D97B64",
      secondary: "#E2A391",
      accent: "#E99B87",
      btnFrom: "#E28E77",
      btnTo: "#D97B64",
      btnText: "#140E0C",
      orbOne: "#4E261B",
      orbTwo: "#341D25",
      orbThree: "#3B281B",
    },
  },
  navigation: {
    links: [
      { label: "Rituals", href: "#treatments" },
      { label: "Process", href: "#process" },
      { label: "Gallery", href: "#gallery" },
      { label: "Packages", href: "#packages" },
      { label: "Visit Us", href: "#visit" },
    ],
    ctaLabel: "Reserve a Ritual",
    ctaHref: "#visit",
  },
  hero: {
    headline: "Restore stillness with",
    highlightText: "botanical warmth & ancient rhythm",
    description:
      "Step out of city rush into acoustic quietude, hand-beaten copper vessels, wild-harvested Indian oils, and unhurried Ayurvedic healing in Indiranagar.",
    primaryCta: "Reserve a Ritual",
    secondaryCta: "Explore Rituals",
    image: "/images/hero-sanctuary.jpg",
    imageAlt:
      "Calm luxury travertine arch spa sanctuary with lotus petals in a copper vessel and fresh eucalyptus",
  },
  trustStrip: [
    {
      label: "Condé Nast Johansens Nominee",
      detail: "Urban Sanctuary, South India",
    },
    {
      label: "Single-Origin Kerala Oils",
      detail: "Small-batch cold-pressed botanicals",
    },
    {
      label: "9 Soundproof Private Suites",
      detail: "Solo & couple travertine wings",
    },
    {
      label: "30-Min Courtyard Buffer",
      detail: "Unhurried herbal tea after every ritual",
    },
  ],
  treatments: {
    eyebrow: "Curated Therapies",
    title: "Signature Rituals & Therapies",
    subtitle:
      "Filter by modality or open any ritual for botanical notes and availability. Every session begins with a warm herbal foot soak.",
    categories: ["All", "Ayurvedic", "Bodywork", "Facial Rituals", "Hydrotherapy"],
    bookCtaLabel: "Reserve This Ritual",
    detailCtaLabel: "Ritual Details",
    items: [
      {
        id: "royal-abhyanga",
        title: "Kairali Warm Abhyanga",
        category: "Ayurvedic",
        duration: "75 mins",
        priceInr: 4200,
        couplePriceInr: 7900,
        description:
          "Synchronized rhythmic strokes using heated sesame, ashwagandha, and vetiver infusions to melt deep muscular fatigue and balance vata.",
        ritualNotes:
          "Performed on a warmed teakwood table with oil poured continuously at body temperature. Includes a gentle marma scalp finish and warm herbal towel compress.",
        botanicals: ["Black Sesame Oil", "Wild Vetiver Root", "Ashwagandha"],
        benefits: ["Deep nervous system calm", "Improved lymphatic flow", "Joint suppleness"],
        idealFor: "Travel fatigue, restless sleep, and dry seasonal tension",
        image: "/images/treatment-abhyanga.jpg",
      },
      {
        id: "moonlight-shirodhara",
        title: "Moonlight Shirodhara",
        category: "Ayurvedic",
        duration: "60 mins",
        priceInr: 4800,
        couplePriceInr: 9100,
        description:
          "A continuous, warm stream of brahmi and sandalwood oil poured gently over the third-eye point to quiet mental chatter and invite deep sleep.",
        ritualNotes:
          "Preceded by a 15-minute neck and shoulder release before a copper dhara pot delivers a steady, rhythmic stream across the forehead.",
        botanicals: ["Brahmi Leaf", "Mysore Sandalwood", "Bhringraj"],
        benefits: ["Relieves screen fatigue", "Supports deeper sleep", "Calms cortisol levels"],
        idealFor: "Overstimulated minds, migraine-prone guests, and jet lag",
        image: "/images/treatment-shirodhara.jpg",
      },
      {
        id: "himalayan-deep-tissue",
        title: "Himalayan Cedar Deep Release",
        category: "Bodywork",
        duration: "90 mins",
        priceInr: 5400,
        couplePriceInr: 10200,
        description:
          "Targeted myofascial pressure paired with warm basalt stones and cedarwood balm to release chronic neck, shoulder, and lower-back tension.",
        ritualNotes:
          "Slow, deliberate forearm and thumb compression focused along the paraspinal muscles and scapulae, alternated with heated Deccan basalt stones.",
        botanicals: ["Deodar Cedarwood", "Eucalyptus Leaf", "Arnica Balm"],
        benefits: ["Targeted knot release", "Posture recovery", "Warm stone comfort"],
        idealFor: "Desk stiffness, athletes, and chronic upper-back tightness",
        image: "/images/treatment-bodywork.jpg",
      },
      {
        id: "saffron-kumkumadi-facial",
        title: "Kashmiri Saffron Luminance Facial",
        category: "Facial Rituals",
        duration: "60 mins",
        priceInr: 4500,
        couplePriceInr: 8600,
        description:
          "Lymphatic kansa-wand sculpting with pure Pampore saffron, rosehip, and lotus nectar for luminous, deeply hydrated glass skin.",
        ritualNotes:
          "Double botanical cleanse, saffron-honey enzyme veil, 20-minute bronze kansa marma lift, and chilled rose-quartz gua sha drainage.",
        botanicals: ["Pampore Saffron", "Damask Rosehip", "Sacred Lotus"],
        benefits: ["Kansa wand lifting", "Brightens dull tone", "Zero harsh actives"],
        idealFor: "Pre-celebration radiance, dehydration, and sensitive skin",
        image: "/images/treatment-facial.jpg",
      },
      {
        id: "rose-oudh-hammam",
        title: "Kannauj Rose & Steam Hammam",
        category: "Hydrotherapy",
        duration: "75 mins",
        priceInr: 5100,
        couplePriceInr: 9600,
        description:
          "Eucalyptus mist bath followed by an almond-cardamom exfoliation and warm rosewater drench inside our private marble hydro suite.",
        ritualNotes:
          "Warm eucalyptus vapour opens pores before a fine almond, roasted cardamom, and raw honey polish is massaged in and rinsed with distilled Kannauj rosewater.",
        botanicals: ["Kannauj Rose", "Green Cardamom", "Sweet Almond"],
        benefits: ["Silky skin renewal", "Sinus & breath clarity", "Detoxifying steam"],
        idealFor: "Humid-weather sluggishness and full-body skin renewal",
        image: "/images/treatment-hydro.jpg",
      },
      {
        id: "sound-bath-float",
        title: "Tibetan Bowl & Magnesium Soak",
        category: "Hydrotherapy",
        duration: "60 mins",
        priceInr: 3900,
        couplePriceInr: 7400,
        description:
          "Mineral-rich warm magnesium tub immersion accompanied by live harmonic singing bowls to reset overstimulated senses.",
        ritualNotes:
          "Guests recline in a dark basalt soaking vessel infused with magnesium flakes and mogra petals while hand-hammered bronze bowls resonate around the suite.",
        botanicals: ["Magnesium Chloride", "Mogra Petals", "Frankincense"],
        benefits: ["Muscle recovery", "Sensory stillness", "Acoustic relaxation"],
        idealFor: "Evening wind-down, restless legs, and deep sensory pause",
        image: "/images/treatment-sound.jpg",
      },
    ],
  },
  process: {
    eyebrow: "The Sanctuary Rhythm",
    title: "Four unhurried chapters in every visit",
    description:
      "Every corner of Prana & Mist is acoustically softened and scented only with distilled vetiver, sandalwood, and fresh mogra. From arrival to farewell tea, nothing is rushed.",
    image: "/images/botanical-ritual.jpg",
    imageAlt:
      "Amber apothecary oil bottles, eucalyptus, sandalwood sticks, and copper mortar on travertine stone",
    captionTitle: "Apothecary Still Life",
    captionOrigin: "Kerala · Kannauj · Kashmir",
    steps: [
      {
        stepNumber: "01",
        title: "Dosha Consultation",
        durationLabel: "10 mins · Courtyard Arrival",
        description:
          "Your ritual opens in our sunlit travertine lounge with a warm tulsi-ginger infusion and an unhurried prakriti check.",
        detail:
          "Your therapist calibrates oil temperature, stroke pressure, and ambient sound frequency to match how your body feels that day.",
      },
      {
        stepNumber: "02",
        title: "Warm Oil Prep",
        durationLabel: "Fresh Small-Batch Blending",
        description:
          "Single-origin Kerala sesame, brahmi, and wild vetiver oils are gently warmed over a brass flame in hand-beaten copper vessels.",
        detail:
          "We blend zero synthetic fragrances or mineral oils—only cold-pressed Indian botanicals infused within the past thirty days.",
      },
      {
        stepNumber: "03",
        title: "90-Min Sanctuary Ritual",
        durationLabel: "Private Acoustic Suite",
        description:
          "Step into a soundproofed limestone suite heated to exact linen comfort for uninterrupted bodywork, stream therapy, or hydro immersion.",
        detail:
          "Zero overhead chatter, zero rushed turnovers. Lighting dims gradually as the ritual shifts from tension release to restorative rest.",
      },
      {
        stepNumber: "04",
        title: "Herbal Tea Rest",
        durationLabel: "30 mins · Complimentary Buffer",
        description:
          "Every booking includes thirty unhurried minutes post-ritual in our courtyard with Kashmiri kahwa, roasted makhana, and seasonal fruit.",
        detail:
          "Allow your nervous system to settle before stepping back onto 100 Feet Road.",
      },
    ],
  },
  gallery: {
    eyebrow: "Sanctuary Spaces",
    title: "Stone, steam, copper & quiet light",
    subtitle:
      "Explore our private travertine suites, apothecary preparation bar, and candlelit therapy rooms. Select any frame to inspect full-screen.",
    frames: [
      {
        id: "gal-hero",
        src: "/images/hero-sanctuary.jpg",
        alt: "Travertine sanctuary arch with copper lotus vessel and sunlit courtyard",
        title: "The Travertine Courtyard",
        caption: "Natural lime plaster arches and quiet water reflections welcome every guest.",
        span: "lead",
      },
      {
        id: "gal-apothecary",
        src: "/images/botanical-ritual.jpg",
        alt: "Amber apothecary bottles, sandalwood sticks, and copper mortar",
        title: "Small-Batch Apothecary",
        caption: "Cold-pressed Kerala oils blended fresh with Kannauj hydrosols.",
        span: "tall",
      },
      {
        id: "gal-shirodhara",
        src: "/images/treatment-shirodhara.jpg",
        alt: "Brass Shirodhara oil vessel in candlelit private therapy suite",
        title: "Candlelit Shirodhara Suite",
        caption: "Hand-beaten brass dhara vessels suspended above warm teak tables.",
        span: "square",
      },
      {
        id: "gal-facial",
        src: "/images/treatment-facial.jpg",
        alt: "Bronze kansa wand, saffron elixir dropper, and dried damask rose buds",
        title: "Kansa & Saffron Rituals",
        caption: "Sculpting bronze wands paired with Pampore saffron nectar.",
        span: "square",
      },
      {
        id: "gal-hydro",
        src: "/images/treatment-hydro.jpg",
        alt: "Dark basalt soaking tub surrounded by warm mist and rose petals",
        title: "Basalt Hydro Wing",
        caption: "Private soaking baths with rose petals and eucalyptus vapour.",
        span: "wide",
      },
      {
        id: "gal-sound",
        src: "/images/treatment-sound.jpg",
        alt: "Hammered Tibetan singing bowl and warm basalt stones on raw linen",
        title: "Sound & Stone Stillness",
        caption: "Harmonic bronze bowls and heated Deccan stones for deep rest.",
        span: "square",
      },
    ],
  },
  testimonials: {
    eyebrow: "Guest Reflections",
    title: "Words from quiet afternoons",
    subtitle: "Verified notes shared by patrons who made stillness part of their routine.",
    items: [
      {
        id: "t1",
        guestName: "Ananya Deshmukh",
        location: "Sadashivanagar, Bengaluru",
        treatment: "Moonlight Shirodhara",
        rating: 5,
        quote:
          "The moment you step past the travertine courtyard, the noise of 100 Feet Road simply disappears. My Shirodhara therapist kept the gentlest pace, and I slept eight uninterrupted hours that night.",
      },
      {
        id: "t2",
        guestName: "Rohan & Kavya Nair",
        location: "Koramangala, Bengaluru",
        treatment: "Sattva Couple's Private Suite",
        rating: 5,
        quote:
          "We booked the couple's suite for our fifth anniversary. The rose-cardamom scrub and warm copper soaking bath felt deeply restorative without ever feeling rushed or ostentatious.",
      },
      {
        id: "t3",
        guestName: "Vikramaditya Rao",
        location: "Indiranagar, Bengaluru",
        treatment: "Executive Stillness Reset",
        rating: 5,
        quote:
          "Easily the cleanest, quietest sanctuary in Bengaluru. Warm towels at the exact right moment, zero loud chatter, and the cedar deep release erased weeks of long-haul flight stiffness.",
      },
      {
        id: "t4",
        guestName: "Meera Subramanian",
        location: "Lavelle Road, Bengaluru",
        treatment: "Kashmiri Saffron Luminance Facial",
        rating: 5,
        quote:
          "The bronze kansa sculpting and saffron elixir left my sensitive skin calm and glowing for days. Sitting in the courtyard with warm kahwa afterward is half the magic.",
      },
    ],
  },
  packages: {
    eyebrow: "Day-Ritual Packages",
    title: "Curated Wellness Immersions",
    subtitle:
      "Toggle between Solo and Couple pricing for multi-hour sanctuary escapes designed for deep renewal and shared quietude.",
    soloLabel: "Solo Guest",
    coupleLabel: "Couple Suite",
    bookCtaLabel: "Reserve This Package",
    whatsappCtaLabel: "Quick Book on WhatsApp",
    items: [
      {
        id: "monsoon-renewal",
        name: "Monsoon Renewal Half-Day",
        badge: "Guest Favourite",
        duration: "2.5 Hours",
        soloPriceInr: 7900,
        soloOriginalPriceInr: 9500,
        couplePriceInr: 14900,
        coupleOriginalPriceInr: 17800,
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
        soloPriceInr: 6400,
        soloOriginalPriceInr: 7600,
        couplePriceInr: 12200,
        coupleOriginalPriceInr: 14500,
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
        name: "Sattva Private Sanctuary Suite",
        badge: "Private Wing",
        duration: "3 Hours",
        soloPriceInr: 8900,
        soloOriginalPriceInr: 10500,
        couplePriceInr: 14500,
        coupleOriginalPriceInr: 17200,
        description:
          "Our candlelit private hydro wing featuring copper soaking bath, aromatic body polish, and unhurried courtyard dining.",
        includes: [
          "75-min Aromatherapy bodywork ritual",
          "45-min Kannauj Rose & Cardamom polish",
          "40-min Private floral milk copper bath",
          "Artisanal wellness bento & sparkling kombucha",
        ],
      },
      {
        id: "radiance-bridal",
        name: "Pre-Celebration Glow Ritual",
        duration: "3.5 Hours",
        soloPriceInr: 11800,
        soloOriginalPriceInr: 13800,
        couplePriceInr: 22000,
        coupleOriginalPriceInr: 25800,
        description:
          "A luminous head-to-toe polish and kansa facial choreography tailored for brides, grooms, and milestone gatherings.",
        includes: [
          "60-min Kashmiri Saffron & Kansa facial",
          "60-min Sandalwood-turmeric body ubtan",
          "45-min Hydrating rose-quartz body wrap",
          "45-min Nourishing jasmine scalp therapy",
        ],
      },
    ],
  },
  giftVoucher: {
    eyebrow: "Thoughtful Gifting",
    title: "Bespoke Gift Vouchers",
    description:
      "Choose Solo or Couple privilege, customize the amount and personal blessing, then prefill your enquiry or order directly on WhatsApp.",
    cardBrandLabel: "PRANA & MIST · SANCTUARY PRIVILEGE",
    cardTagline: "Redeemable across all rituals, day packages & botanicals",
    validityNote: "Valid for 12 months · Instant digital e-voucher or Indiranagar linen gift box",
    soloModeLabel: "Solo Experience",
    coupleModeLabel: "Couple Experience",
    amountsInr: [2500, 5000, 10000, 15000],
    occasions: ["Birthday", "Anniversary", "Festive", "Thank You"],
    defaultRecipientPlaceholder: "Aarav & Meera",
    defaultMessagePlaceholder: "Wishing you an unhurried afternoon of stillness and warmth.",
    prefillCtaLabel: "Prefill Voucher Enquiry",
    whatsappCtaLabel: "Order via WhatsApp",
    whatsappPrefix: "Namaste! I would like to purchase a Prana & Mist Gift Voucher.",
  },
  faq: {
    eyebrow: "Sanctuary Etiquette & Care",
    title: "Questions before your visit",
    subtitle:
      "Everything you need to know about arrival pacing, pregnancy-safe therapies, gifting, and rescheduling.",
    items: [
      {
        id: "faq-arrival",
        question: "How early should I arrive before my ritual?",
        answer:
          "Please arrive 15 minutes prior to your scheduled time. This gives you unhurried space to enjoy a warm tulsi welcome drink, complete a brief dosha & pressure preference form, and transition calmly into your suite without cutting into your therapy minutes.",
      },
      {
        id: "faq-pregnancy",
        question: "Do you offer pregnancy-safe and postpartum rituals?",
        answer:
          "Yes. Guests in their second or third trimester can choose tailored side-lying warm sesame bodywork, lymphatic foot and scalp therapies, and our chemical-free Kashmiri Saffron Luminance facial. Simply mention your trimester when reserving so our senior Ayurvedic practitioner prepares a bespoke oil blend.",
      },
      {
        id: "faq-etiquette",
        question: "What is the sanctuary etiquette regarding phones and dress?",
        answer:
          "All therapy wings are silent, phone-free zones. Raw cotton robes, single-use innerwear, warm slippers, and private rain-shower amenities are provided inside every suite so you do not need to bring anything with you.",
      },
      {
        id: "faq-vouchers",
        question: "How are Gift Vouchers delivered and how long are they valid?",
        answer:
          "Digital e-vouchers are issued within 2 hours of confirmation via WhatsApp or email. Physical khadi-linen gift boxes sealed with a brass wax stamp can be collected in Indiranagar or dispatched via courier across Bengaluru. All vouchers remain valid for 12 months.",
      },
      {
        id: "faq-reschedule",
        question: "What is your rescheduling and cancellation policy?",
        answer:
          "Plans shift—we gladly reschedule or cancel without fee up to 12 hours before your appointment. For couple suites and half-day packages, we kindly request 24 hours notice so another guest can be accommodated.",
      },
    ],
  },
  enquiryForm: {
    eyebrow: "Sanctuary Concierge",
    title: "Reserve or Enquire",
    subtitle:
      "Send your preferred date, ritual, or gift voucher request. Our concierge confirms suite availability within 30 minutes.",
    timeSlots: [
      "Morning · 10:00 AM – 12:30 PM",
      "Afternoon · 1:00 PM – 4:00 PM",
      "Evening · 4:30 PM – 7:30 PM",
    ],
    enquiryTypes: [
      { value: "ritual", label: "Single Ritual" },
      { value: "package", label: "Day Package" },
      { value: "voucher", label: "Gift Voucher" },
    ],
    submitLabel: "Confirm Enquiry",
    whatsappSubmitLabel: "Send via WhatsApp",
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
      {
        label: "Google Maps",
        href: "https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru",
      },
    ],
    copyrightOwner: "Prana & Mist Sanctuary",
    legalNote: "All prices inclusive of herbal tea service. Taxes as applicable.",
  },
};
