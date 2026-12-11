export interface ThemePalette {
  canvas: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  accentInk: string;
  secondary: string;
  plum: string;
  sage: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  duration: string;
  priceInr: number;
  tag?: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  editorialIntro: string;
  items: ServiceItem[];
}

export interface TransformationCase {
  id: string;
  title: string;
  category: string;
  duration: string;
  stylistName: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  notes: string;
}

export interface StylistProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  languages: string;
  signatureRitual: string;
  bio: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface BridalPackage {
  id: string;
  name: string;
  editionTag: string;
  priceInr: number;
  sessions: string;
  description: string;
  inclusions: string[];
}

export const siteConfig = {
  brand: {
    name: "Kesar & Silk",
    fullName: "Kesar & Silk — Heritage Salon & Botanical Beauty Studio",
    tagline: "Atelier of Ayurvedic Beauty & Bridal Craft",
    editionLabel: "ISSUE NO. 04 · C-SCHEME, JAIPUR",
    established: "Est. 2014",
    city: "Jaipur, Rajasthan",
  },
  theme: {
    defaultMode: "light" as "light" | "dark",
    storageKey: "kesar-silk-atelier-theme",
    lightLabel: "Morning Silk",
    darkLabel: "Evening Attar",
    light: {
      canvas: "#FBF7F1",
      surface: "#F3ECE1",
      card: "#FFFFFF",
      ink: "#211816",
      muted: "#695954",
      border: "#E0D3C3",
      accent: "#A63A2B",
      accentInk: "#FFFBF7",
      secondary: "#C67D24",
      plum: "#5B2333",
      sage: "#4E5D4E",
    } satisfies ThemePalette,
    dark: {
      canvas: "#151011",
      surface: "#1F1719",
      card: "#281E21",
      ink: "#F6EFE6",
      muted: "#B8A79E",
      border: "#3E2F33",
      accent: "#E06B58",
      accentInk: "#151011",
      secondary: "#E6A84C",
      plum: "#8C3B52",
      sage: "#7D937B",
    } satisfies ThemePalette,
  },
  seo: {
    title: "Kesar & Silk — Heritage Salon, Ayurvedic Skin & Bridal Studio | Jaipur",
    description:
      "Traditional Indian salon and botanical beauty atelier in C-Scheme, Jaipur. Explore our INR service menu, before-and-after lookbook, master stylists, and WhatsApp appointment concierge.",
    siteUrl: "https://kesarandsilk.example.com",
    ogImage: "/images/og-cover.svg",
    keywords: [
      "Indian beauty salon Jaipur",
      "bridal makeup studio C-Scheme",
      "Ayurvedic hair spa Kansa facial",
      "saree draping salon",
      "organic Sojat mehndi studio",
    ],
  },
  contact: {
    whatsappNumber: "919829044112",
    whatsappDefaultMessage:
      "Namaste Kesar & Silk Atelier, I would like to enquire about booking a ritual appointment.",
    phoneDisplay: "+91 98290 44112",
    email: "concierge@kesarandsilk.example",
    address: "18-B Bhagwan Das Road, C-Scheme, Jaipur, Rajasthan 302001",
    landmark: "Beside the Old Banyan Courtyard, 400m from Central Park Gate 2",
    hours: [
      { days: "Tuesday – Friday", time: "10:00 AM – 8:00 PM" },
      { days: "Saturday – Sunday", time: "9:30 AM – 8:30 PM" },
      { days: "Monday", time: "Closed (Bridal On-Location Only)" },
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=C-Scheme,+Jaipur,+Rajasthan+302001&output=embed",
    mapDirectionsUrl:
      "https://maps.google.com/?q=C-Scheme,+Jaipur,+Rajasthan+302001",
    instagramHandle: "@kesarandsilk.atelier",
    instagramUrl: "https://instagram.com",
  },
  navigation: [
    { label: "Philosophy", href: "#philosophy" },
    { label: "Service Menu", href: "#services" },
    { label: "Lookbook", href: "#transformations" },
    { label: "Artisans", href: "#stylists" },
    { label: "Bridal", href: "#bridal" },
    { label: "Reserve", href: "#booking" },
  ],
  hero: {
    issueMeta: "JAIPUR HERITAGE EDITION · VOL. IV",
    headline: "Timeless Rituals for Hair, Skin & Bridal Radiance.",
    lead: "Inside a quiet sandstone bungalow in C-Scheme, our artisans pair slow-steeped Ayurvedic botanicals, Kansa bronze massage, and contemporary hair architecture—never rushed, always personal.",
    primaryCta: "Reserve an Appointment",
    secondaryCta: "Explore Service Menu",
    image: "/images/hero-atelier-arch.svg",
    imageAlt:
      "Editorial illustration of a traditional Rajasthani jharokha arch framing brass apothecary bowls, saffron blossoms, and jasmine garlands",
    plateCaption: "PLATE 01 — The Jharokha Apothecary & Bridal Sanctuary, Jaipur",
    editorialNotes: [
      {
        label: "Botanical Apothecary",
        detail: "Cold-infused bhringraj, Kashmiri saffron & fresh Sojat henna ground weekly.",
      },
      {
        label: "Private Bridal Courtyard",
        detail: "Dedicated sanctuary wing for heirloom saree draping, mogra pinning & family trials.",
      },
    ],
  },
  philosophy: {
    sectionIndex: "01",
    eyebrow: "THE ATELIER MANIFESTO",
    title: "Crafted slowly, in the rhythm of traditional Indian care.",
    dropCapParagraph:
      "Before beauty became an assembly line of harsh bleaches and hurried blowouts, Indian households treated hair and skin as living rituals. At Kesar & Silk, every appointment begins with warm cardamom-tulsi tea and a quiet consultation under soft daylight.",
    bodyParagraph:
      "Our stylists work one guest at a time—combining precision modern cutting and colour chemistry with hand-pounded botanical masks, bronze Kansa lymphatic drainage, and heritage bridal draping passed down across generations.",
    pullQuote:
      "True radiance is never painted over tired skin; it is coaxed back through warmth, botanical oil, and unhurried hands.",
    pullQuoteAuthor: "Meenakshi Rathore, Founder & Bridal Director",
    pillars: [
      {
        index: "I",
        title: "Small-Batch Botanicals",
        detail: "Single-origin Kannauj rosewater, Nagaur methi, and cold-pressed sesame oils mixed fresh to order.",
      },
      {
        index: "II",
        title: "Kansa & Marma Touch",
        detail: "Hand-cast bell-metal wands stimulate facial marma points to soften tension and brighten dullness.",
      },
      {
        index: "III",
        title: "Couture Heritage Draping",
        detail: "From crisp Kanjeevaram pleats to Rajputi poshak pinning built to hold effortlessly for twelve hours.",
      },
    ],
  },
  serviceMenu: {
    sectionIndex: "02",
    eyebrow: "CURATED IN-STUDIO PRICING",
    title: "The Ritual & Service Index",
    subtitle:
      "Transparent, inclusive Indian Rupee (INR) tariffs. Select any ritual below to pre-fill your WhatsApp appointment request.",
    categories: [
      {
        id: "hair",
        label: "Hair & Botanical Scalp",
        editorialIntro:
          "Warm oil infusions, precision shaping, and ammonia-gentle glossing tailored for Indian hair density and hard-water climates.",
        items: [
          {
            id: "hair-champi",
            name: "Champi & Bhringraj Hot Oil Ritual",
            duration: "45 min",
            priceInr: 1450,
            tag: "Signature",
            description:
              "Slow-warmed bhringraj, curry leaf, and almond oil scalp therapy with neck-shoulder release and steam wrap.",
          },
          {
            id: "hair-cut",
            name: "Precision Cut & Silk Blowout",
            duration: "60 min",
            priceInr: 1950,
            description:
              "Face-framing dry & wet tailoring with botanical hibiscus mist and frizz-taming round-brush finish.",
          },
          {
            id: "hair-keratin",
            name: "Raw Honey & Hibiscus Repair Spa",
            duration: "75 min",
            priceInr: 3400,
            tag: "Bestseller",
            description:
              "Deep protein-moisture restoration for colour-treated or sun-parched lengths using aloe and raw forest honey.",
          },
          {
            id: "hair-balayage",
            name: "Cinnamon & Chestnut Hand-Painted Balayage",
            duration: "150 min",
            priceInr: 6800,
            description:
              "Low-ammonia dimensional ribbons calibrated to warm Indian undertones, finished with bond-seal glaze.",
          },
          {
            id: "hair-gloss",
            name: "Ammonia-Free Root Touch & Tea Gloss",
            duration: "90 min",
            priceInr: 3900,
            description:
              "Seamless grey blending with black-tea tannin shine rinse and soothing chamomile scalp serum.",
          },
        ],
      },
      {
        id: "skin",
        label: "Ayurvedic Skin & Kansa",
        editorialIntro:
          "Restorative facials combining traditional bronze tools, saffron-infused oils, and gentle botanical exfoliation.",
        items: [
          {
            id: "skin-kansa",
            name: "Kansa Wand Marma Lift Facial",
            duration: "60 min",
            priceInr: 3200,
            tag: "Signature",
            description:
              "Lymphatic sculpting with hand-forged copper-tin Kansa wand, ashwagandha balm, and chilled rose quartz finish.",
          },
          {
            id: "skin-kumkumadi",
            name: "Kumkumadi Saffron Radiance Therapy",
            duration: "75 min",
            priceInr: 4100,
            tag: "Bridal Prep",
            description:
              "Pure Pampore kesar oil infusion, gentle rice-bran ubtan polish, and soothing lotus-petal peel-off mask.",
          },
          {
            id: "skin-detox",
            name: "Multani Mitti & Kannauj Rose Detox",
            duration: "45 min",
            priceInr: 2100,
            description:
              "Clarifying mineral clay ritual for humid weather congestion, balanced with steam-distilled rose hydrosol.",
          },
          {
            id: "skin-vetiver",
            name: "Sandalwood & Vetiver Soothing Ritual",
            duration: "60 min",
            priceInr: 2650,
            description:
              "Cooling Mysore chandan and khus compress designed to calm redness and restore post-travel hydration.",
          },
          {
            id: "skin-glass",
            name: "Pre-Event Silk Hydration Facial",
            duration: "75 min",
            priceInr: 3800,
            description:
              "Zero-downtime plumping ritual combining licorice extract, hyaluronic dew, and cryo-spoon toning.",
          },
        ],
      },
      {
        id: "bridal",
        label: "Bridal & Saree Draping",
        editorialIntro:
          "Skin-first, breathable bridal artistry that photographs beautifully in mandap daylight and chandelier receptions alike.",
        items: [
          {
            id: "bridal-signature",
            name: "Signature Heritage Bridal Makeup & Hair",
            duration: "180 min",
            priceInr: 24500,
            tag: "Flagship",
            description:
              "Custom undertone base, waterproof kohl & soft metallic eye artistry, jewel setting, and full saree/lehenga draping.",
          },
          {
            id: "bridal-sangeet",
            name: "Sangeet & Engagement Soft-Focus Look",
            duration: "120 min",
            priceInr: 12500,
            description:
              "Luminous satin finish, textured waves or braided floral crown, and secure dupatta/drape pinning.",
          },
          {
            id: "bridal-draping",
            name: "Heirloom Saree & Double-Dupatta Draping",
            duration: "45 min",
            priceInr: 3500,
            tag: "Add-On",
            description:
              "Precision box-pleating for heavy zari Kanjeevarams, Banarasi silks, or bridal lehengas with veiled odhni.",
          },
          {
            id: "bridal-mogra",
            name: "Fresh Jasmine & Mogra Hair Architecture",
            duration: "45 min",
            priceInr: 2800,
            description:
              "Hand-woven fresh mogra, baby's breath, and antique passaa/parandi styling anchored for dancing.",
          },
          {
            id: "bridal-trial",
            name: "1-on-1 Bridal Consultation & Trial",
            duration: "90 min",
            priceInr: 4500,
            description:
              "Private look design testing two eye-and-lip palettes alongside jewellery and neckline harmony.",
          },
        ],
      },
      {
        id: "mehndi",
        label: "Mehndi, Nails & Brows",
        editorialIntro:
          "Organic Rajasthani henna without synthetic dyes, paired with clean nail grooming and natural brow framing.",
        items: [
          {
            id: "mehndi-bridal",
            name: "Organic Sojat Bridal Mehndi (Hands & Feet)",
            duration: "150 min",
            priceInr: 7500,
            tag: "Organic",
            description:
              "Triple-sifted Sojat henna mixed with eucalyptus and clove oils for deep maroon stain—zero PPD chemicals.",
          },
          {
            id: "mehndi-festive",
            name: "Minimalist Festive Mandala Mehndi",
            duration: "60 min",
            priceInr: 2200,
            description:
              "Delicate jaali, lotus, and architectural cuff motifs for karva chauth, pujas, and bridesmaids.",
          },
          {
            id: "brows-kohl",
            name: "Kohl Brow Mapping & Organic Threading",
            duration: "25 min",
            priceInr: 550,
            description:
              "Cotton-thread shaping aligned to bone structure with soothing aloe gel and castor-oil brow conditioning.",
          },
          {
            id: "nails-manicure",
            name: "Almond Oil Cuticle Manicure & Gel Gloss",
            duration: "50 min",
            priceInr: 1650,
            description:
              "Warm sweet-almond soak, gentle cuticle care, and chip-resistant sheer rose or terracotta polish.",
          },
          {
            id: "nails-pedicure",
            name: "Rose-Salt Pedicure & Foot Marma",
            duration: "60 min",
            priceInr: 2150,
            description:
              "Himalayan pink salt exfoliation, kokum butter heel mask, and restorative calf-to-toe acupressure.",
          },
        ],
      },
    ] satisfies ServiceCategory[],
  },
  beforeAfter: {
    sectionIndex: "03",
    eyebrow: "THE TRANSFORMATION LOOKBOOK",
    title: "Before & After Plates",
    subtitle:
      "Drag the brass hairline across each editorial plate to inspect the shift in texture, radiance, and drape.",
    cases: [
      {
        id: "case-bridal",
        title: "Skin-First Bridal Radiance & Odhni Architecture",
        category: "Bridal & Saree Draping",
        duration: "3 Hours · Studio Suite",
        stylistName: "Meenakshi Rathore",
        beforeLabel: "Pre-Prep Canvas",
        afterLabel: "After Ritual",
        beforeImage: "/images/transform-bridal-before.svg",
        afterImage: "/images/transform-bridal-after.svg",
        beforeAlt: "Illustration showing unadorned pre-ritual bridal canvas before Kansa prep and saree draping",
        afterAlt: "Illustration showing luminous bridal glow, kohl eye framing, mogra garland hair, and sculpted silk odhni drape",
        notes:
          "Prepared with a 25-minute Kansa cooling prep before layering sheer serum tint, smoky bronze kohl, and crisp hand-pleated Benarasi silk.",
      },
      {
        id: "case-hair",
        title: "Monsoon Frizz to Cinnamon-Chestnut Silk Gloss",
        category: "Hair & Botanical Scalp",
        duration: "2.5 Hours · Hair Wing",
        stylistName: "Kabir Malhotra",
        beforeLabel: "Dry & Oxidized",
        afterLabel: "Gloss & Layers",
        beforeImage: "/images/transform-hair-before.svg",
        afterImage: "/images/transform-hair-after.svg",
        beforeAlt: "Illustration of dry, uneven-toned wavy hair before botanical glossing and layered precision cut",
        afterAlt: "Illustration of glossy, layered cinnamon-chestnut waves with smooth cuticle shine",
        notes:
          "Rebalanced cuticle porosity with a raw honey & hibiscus mask before hand-painting warm cinnamon ribbons and soft collarbone framing.",
      },
      {
        id: "case-kansa",
        title: "Fatigued Complexion to Kumkumadi Saffron Glow",
        category: "Ayurvedic Skin & Kansa",
        duration: "75 Minutes · Therapy Room",
        stylistName: "Dr. Vasudha Iyer",
        beforeLabel: "Dull & Tense",
        afterLabel: "Lifted & Dewy",
        beforeImage: "/images/transform-skin-before.svg",
        afterImage: "/images/transform-skin-after.svg",
        beforeAlt: "Illustration depicting fatigued skin tension lines prior to Kansa lymphatic therapy",
        afterAlt: "Illustration depicting relaxed, evenly luminous skin tone after Kumkumadi saffron and Kansa wand massage",
        notes:
          "Targeted jawline and brow marma drainage using our warmed bronze Kansa wand and 4-drop Pampore saffron nectar.",
      },
      {
        id: "case-mehndi",
        title: "Bare Hands to Deep Sojat Bridal Mandala",
        category: "Mehndi, Nails & Brows",
        duration: "2.5 Hours · Courtyard",
        stylistName: "Rukhsar Begum",
        beforeLabel: "Unadorned",
        afterLabel: "48-Hr Stain",
        beforeImage: "/images/transform-mehndi-before.svg",
        afterImage: "/images/transform-mehndi-after.svg",
        beforeAlt: "Illustration of unadorned hands prior to henna application and almond manicure",
        afterAlt: "Illustration of intricate Rajasthani mandala henna stain and sheer terracotta manicure",
        notes:
          "Hand-piped jharokha arches and lotus cuffs using fresh Sojat leaves, clove steam sealing, and sweet-almond cuticle polish.",
      },
    ] satisfies TransformationCase[],
  },
  stylists: {
    sectionIndex: "04",
    eyebrow: "THE ATELIER GUILD",
    title: "Master Stylists & Ritualists",
    subtitle:
      "Every chair is led by a specialist with over seven years in heritage beauty, dermatological Ayurveda, or couture hair architecture.",
    profiles: [
      {
        id: "meenakshi",
        name: "Meenakshi Rathore",
        role: "Founder & Principal Bridal Director",
        experience: "14 Years · Jaipur & Udaipur",
        languages: "Hindi, English, Marwari",
        signatureRitual: "Signature Heritage Bridal Makeup & Hair",
        bio: "Trained in classical theatre and skin-first editorial artistry, Meenakshi designs breathable bridal looks that honour heirloom textiles, temple jewellery, and natural skin texture.",
        image: "/images/stylist-meenakshi.svg",
        imageAlt: "Editorial silhouette portrait plate of Meenakshi Rathore, Bridal Director",
        featured: true,
      },
      {
        id: "kabir",
        name: "Kabir Malhotra",
        role: "Senior Hair Architect & Colourist",
        experience: "10 Years · Mumbai & Jaipur",
        languages: "Hindi, English, Punjabi",
        signatureRitual: "Cinnamon & Chestnut Hand-Painted Balayage",
        bio: "Known for low-maintenance dimensional colour tailored to dark Indian hair bases and dry-cut shaping that air-dries gracefully.",
        image: "/images/stylist-kabir.svg",
        imageAlt: "Editorial portrait plate of Kabir Malhotra, Senior Hair Architect",
      },
      {
        id: "vasudha",
        name: "Vasudha Iyer",
        role: "Lead Ayurvedic Aesthetician",
        experience: "9 Years · Kerala & Rajasthan",
        languages: "English, Hindi, Tamil",
        signatureRitual: "Kansa Wand Marma Lift Facial",
        bio: "Combines traditional Kerala marma pressure points with freshly steeped saffron, sandalwood, and vetiver formulations for reactive and bridal skin.",
        image: "/images/stylist-vasudha.svg",
        imageAlt: "Editorial portrait plate of Vasudha Iyer, Ayurvedic Aesthetician",
      },
      {
        id: "rukhsar",
        name: "Rukhsar Begum",
        role: "Heritage Mehndi & Draping Master",
        experience: "12 Years · Shekhawati & Jaipur",
        languages: "Hindi, Urdu, English",
        signatureRitual: "Organic Sojat Bridal Mehndi (Hands & Feet)",
        bio: "Third-generation henna artist celebrated for crisp jharokha motifs, fresh mogra florals, and wrinkle-free Banarasi saree pleating.",
        image: "/images/stylist-rukhsar.svg",
        imageAlt: "Editorial portrait plate of Rukhsar Begum, Heritage Mehndi & Draping Master",
      },
    ] satisfies StylistProfile[],
  },
  bridalEditions: {
    sectionIndex: "05",
    eyebrow: "SEASONAL WEDDING TROUSSEAU",
    title: "Curated Bridal & Festive Editions",
    subtitle:
      "Multi-ritual studio reservations designed around Indian wedding timelines, complete with private courtyard hospitality.",
    packages: [
      {
        id: "pkg-haldi",
        name: "Haldi & Mehndi Radiance",
        editionTag: "2-DAY PRE-WEDDING",
        priceInr: 14900,
        sessions: "2 Studio Visits · 5 Hours Total",
        description:
          "Prepares skin and hair naturally ahead of the festivities with organic henna and cooling botanicals.",
        inclusions: [
          "Kumkumadi Saffron Radiance Therapy (75 min)",
          "Organic Sojat Bridal Mehndi — Hands & Feet",
          "Bhringraj Hot Oil Champi & Hair Wash",
          "Almond Oil Cuticle Manicure & Rose-Salt Pedicure",
        ],
      },
      {
        id: "pkg-sangeet",
        name: "Sangeet & Cocktail Atelier",
        editionTag: "EVENING CELEBRATION",
        priceInr: 22500,
        sessions: "Trial + Event Day",
        description:
          "Sculpted hair, luminous evening artistry, and effortless drape pinning built for hours of music and dance.",
        inclusions: [
          "Pre-Event Silk Hydration Facial (48 hrs prior)",
          "Sangeet Soft-Focus Makeup & Textured Hair",
          "Heirloom Saree or Lehenga Double-Draping",
          "Touch-Up Lip & Kohl Kit to Keep",
        ],
      },
      {
        id: "pkg-royal",
        name: "The Royal Jaipur Bridal Suite",
        editionTag: "COMPLETE TROUSSEAU",
        priceInr: 42000,
        sessions: "4 Visits + Private Bridal Wing",
        description:
          "Our flagship heritage itinerary with Principal Director Meenakshi Rathore and dedicated courtyard sanctuary access.",
        inclusions: [
          "1-on-1 Bridal Consultation & Full Look Trial",
          "Kansa Marma Lift + Kumkumadi Prep Series",
          "Organic Sojat Bridal Mehndi & Nail Rituals",
          "Wedding Day Signature Makeup, Mogra Hair & Draping",
        ],
      },
    ] satisfies BridalPackage[],
  },
  booking: {
    sectionIndex: "06",
    eyebrow: "APPOINTMENT CONCIERGE",
    title: "Reserve Your Chair",
    subtitle:
      "Choose your ritual and preferred artisan. Submitting composes a formatted WhatsApp booking request directly to our Jaipur reception desk.",
    timeSlots: [
      "10:00 AM",
      "11:30 AM",
      "1:30 PM",
      "3:30 PM",
      "5:00 PM",
      "6:30 PM",
    ],
    visitNotes:
      "Walk-ins are warmly welcomed for brow threading and express champi rituals; bridal trials and Kansa facials require prior booking.",
  },
  footer: {
    editorialNote:
      "Crafted as a living tribute to Indian botanicals, quiet hospitality, and unhurried salon craft. Edit every text, colour, price, and image in site.config.ts.",
    copyright: "© 2026 Kesar & Silk Atelier. Sample studio template.",
  },
};

export type SiteConfig = typeof siteConfig;
