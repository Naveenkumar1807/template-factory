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
  image: string;
  imageAlt: string;
  items: ServiceItem[];
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
  durationHint: string;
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

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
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

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  occasion: string;
  city: string;
  ritual: string;
}

export interface BridalPackage {
  id: string;
  name: string;
  editionTag: string;
  studioPriceInr: number;
  destinationPriceInr: number;
  sessions: string;
  description: string;
  inclusions: string[];
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: "Kesar & Silk",
    fullName: "Kesar & Silk — Heritage Salon & Botanical Beauty Studio",
    tagline: "Atelier of Ayurvedic Beauty & Bridal Craft",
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
    ogImage: "/images/hero-salon.jpg",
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
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Lookbook", href: "#transformations" },
    { label: "Artisans", href: "#stylists" },
    { label: "Bridal", href: "#bridal" },
  ],
  hero: {
    headline: "Timeless Rituals for Hair, Skin & Bridal Radiance.",
    lead: "Inside a sunlit sandstone sanctuary in C-Scheme, Jaipur, our artisans pair slow-steeped Ayurvedic botanicals, Kansa bronze touch, and heritage bridal draping.",
    primaryCta: "Reserve an Appointment",
    secondaryCta: "Explore Service Menu",
    image: "/images/hero-salon.jpg",
    imageAlt:
      "Sunlit heritage salon interior with carved wooden arched mirrors, linen curtains, upholstered chairs, and brass botanical bowls",
  },
  trustStrip: {
    items: [
      { label: "Featured In", value: "Vogue India Bridal Edit" },
      { label: "Recognized By", value: "Condé Nast Traveller Spa Guide" },
      { label: "Botanicals", value: "100% Pure Sojat Henna & Pampore Kesar" },
      { label: "Guest Rating", value: "4.9 / 5 Across 640+ Studio Visits" },
    ],
  },
  serviceMenu: {
    eyebrow: "Curated In-Studio Tariffs",
    title: "The Ritual & Service Menu",
    subtitle:
      "Transparent Indian Rupee pricing across hair, Kansa skin therapy, bridal draping, and Sojat mehndi. Select any ritual to pre-fill your booking.",
    categories: [
      {
        id: "hair",
        label: "Hair & Botanical Scalp",
        editorialIntro:
          "Warm oil infusions, precision shaping, and low-ammonia glossing calibrated for Indian hair density and mineral-rich water.",
        image: "/images/treatment-shirodhara.jpg",
        imageAlt:
          "Warm herbal oil flowing gently from a hammered brass shirodhara vessel over a linen-draped Ayurvedic treatment bed",
        items: [
          {
            id: "hair-champi",
            name: "Champi & Bhringraj Hot Oil Ritual",
            duration: "45 min",
            priceInr: 1450,
            tag: "Signature",
            description:
              "Slow-warmed bhringraj, curry leaf, and almond oil scalp therapy with neck-shoulder release and herbal steam wrap.",
          },
          {
            id: "hair-shirodhara",
            name: "Kesar & Brahmi Shirodhara Hair Spa",
            duration: "60 min",
            priceInr: 2950,
            tag: "Restorative",
            description:
              "Continuous warm stream of brahmi-infused sesame oil to deeply calm the scalp, nourish follicles, and soften brittle strands.",
          },
          {
            id: "hair-cut",
            name: "Precision Cut & Silk Blowout",
            duration: "60 min",
            priceInr: 1950,
            description:
              "Face-framing dry and wet tailoring finished with botanical hibiscus mist and a smooth round-brush blowout.",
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
              "Low-ammonia dimensional ribbons calibrated to warm Indian undertones, finished with a bond-seal botanical glaze.",
          },
        ],
      },
      {
        id: "skin",
        label: "Ayurvedic Skin & Kansa",
        editorialIntro:
          "Restorative facials combining traditional copper-tin bronze wands, saffron nectar, and gentle ubtan exfoliation.",
        image: "/images/treatment-facial.jpg",
        imageAlt:
          "Carved brass Kansa facial wand beside dried damask rosebuds, saffron oil dropper bottle, and handwoven cotton towel",
        items: [
          {
            id: "skin-kansa",
            name: "Kansa Wand Marma Lift Facial",
            duration: "60 min",
            priceInr: 3200,
            tag: "Signature",
            description:
              "Lymphatic sculpting with a hand-forged copper-tin Kansa wand, ashwagandha balm, and chilled rose quartz finish.",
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
              "Zero-downtime plumping ritual combining licorice extract, botanical dew, and chilled bronze toning.",
          },
        ],
      },
      {
        id: "bridal",
        label: "Bridal & Saree Draping",
        editorialIntro:
          "Skin-first, breathable bridal artistry designed to look luminous in morning mandap daylight and chandelier receptions alike.",
        image: "/images/bridal-atelier.jpg",
        imageAlt:
          "Crimson and gold woven silk saree folded beside a brass tray holding kundan bridal choker, jhumka earrings, attar bottle, and jasmine buds",
        items: [
          {
            id: "bridal-signature",
            name: "Signature Heritage Bridal Makeup & Hair",
            duration: "180 min",
            priceInr: 24500,
            tag: "Flagship",
            description:
              "Custom undertone base, waterproof kohl and soft metallic eye artistry, jewel setting, and full saree or lehenga draping.",
          },
          {
            id: "bridal-sangeet",
            name: "Sangeet & Engagement Soft-Focus Look",
            duration: "120 min",
            priceInr: 12500,
            description:
              "Luminous satin finish, textured waves or braided floral crown, and secure dupatta pinning built for dancing.",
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
              "Hand-woven fresh mogra garlands, heirloom passaa pinning, and balanced structural volume.",
          },
          {
            id: "bridal-trial",
            name: "1-on-1 Bridal Consultation & Trial",
            duration: "90 min",
            priceInr: 4500,
            description:
              "Private look design testing two eye-and-lip palettes alongside jewellery and blouse neckline harmony.",
          },
        ],
      },
      {
        id: "mehndi",
        label: "Mehndi, Nails & Brows",
        editorialIntro:
          "Triple-sifted Rajasthani Sojat henna without synthetic dyes, paired with sweet-almond nail grooming and clean brow framing.",
        image: "/images/wedding-details.jpg",
        imageAlt:
          "Bridal hands adorned with intricate deep maroon Sojat mehndi, ruby bangles, antique brass kaleere, and fresh white mogra garlands",
        items: [
          {
            id: "mehndi-bridal",
            name: "Organic Sojat Bridal Mehndi (Hands & Feet)",
            duration: "150 min",
            priceInr: 7500,
            tag: "Organic",
            description:
              "Fresh Sojat henna mixed with eucalyptus and clove oils for a rich maroon stain with zero PPD chemicals.",
          },
          {
            id: "mehndi-festive",
            name: "Minimalist Festive Mandala Mehndi",
            duration: "60 min",
            priceInr: 2200,
            description:
              "Delicate jaali, lotus, and architectural cuff motifs for pujas, festive evenings, and bridesmaids.",
          },
          {
            id: "brows-kohl",
            name: "Kohl Brow Mapping & Organic Threading",
            duration: "25 min",
            priceInr: 550,
            description:
              "Cotton-thread shaping aligned to bone structure with soothing aloe gel and castor-oil conditioning.",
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
  process: {
    eyebrow: "The Atelier Rhythm",
    title: "Four unhurried steps from tea welcome to finishing drape.",
    subtitle:
      "Every appointment follows a quiet, deliberate pace—never rushed between chairs, always tailored to your skin, hair porosity, and occasion.",
    featureImage: "/images/botanical-ritual.jpg",
    featureImageAlt:
      "Hammered copper mortar and pestle, amber glass apothecary oil bottles, sandalwood sticks, and fresh vetiver blades on travertine stone",
    steps: [
      {
        step: "01",
        title: "Cardamom Tea & Consultation",
        detail:
          "Begin with warm tulsi-cardamom infusion while your artisan assesses scalp balance, skin sensitivity, or bridal textile tones.",
        durationHint: "10 min welcome",
      },
      {
        step: "02",
        title: "Small-Batch Botanical Blending",
        detail:
          "Fresh Pampore saffron, Kannauj rosewater, cold-pressed sesame oil, and Sojat henna pastes are mixed in-house right before your ritual.",
        durationHint: "Fresh to order",
      },
      {
        step: "03",
        title: "Marma Touch & Craft Execution",
        detail:
          "Unhurried hand-cast Kansa drainage, dry-cut hair architecture, or breathable bridal layering in private sunlit rooms.",
        durationHint: "45 – 180 min",
      },
      {
        step: "04",
        title: "Finishing Drape & Home Rituals",
        detail:
          "Heirloom saree pleating, fresh mogra pinning, and personalized botanical aftercare notes to preserve radiance for days.",
        durationHint: "Aftercare guide",
      },
    ] satisfies ProcessStep[],
  },
  beforeAfter: {
    eyebrow: "The Transformation Lookbook",
    title: "Before & After Plates & Studio Gallery",
    subtitle:
      "Drag the comparison handle to inspect the shift from raw pre-ritual tone to finished radiance, or explore our editorial sanctuary gallery below.",
    cases: [
      {
        id: "case-bridal",
        title: "Skin-First Bridal Radiance & Heirloom Jewellery Setting",
        category: "Bridal & Saree Draping",
        duration: "3 Hours · Bridal Suite",
        stylistName: "Meenakshi Rathore",
        beforeLabel: "Pre-Prep Tone",
        afterLabel: "Finished Ritual",
        beforeImage: "/images/bridal-atelier.jpg",
        afterImage: "/images/bridal-atelier.jpg",
        beforeAlt:
          "Muted pre-ritual view of crimson silk saree and kundan jewellery arrangement before finishing preparation",
        afterAlt:
          "Warm luminous finished view of crimson and gold Kanjeevaram silk, kundan choker, attar flacon, and fresh jasmine blossoms",
        notes:
          "Prepared with a 25-minute Kansa cooling ritual before pressing crisp Benarasi pleats, layering luminous serum finish, and anchoring heirloom kundan.",
      },
      {
        id: "case-hair",
        title: "Warm Shirodhara Oil Infusion & Cuticle Gloss",
        category: "Hair & Botanical Scalp",
        duration: "90 Minutes · Therapy Wing",
        stylistName: "Kabir Malhotra",
        beforeLabel: "Raw Dry Tone",
        afterLabel: "Oil-Sealed Gloss",
        beforeImage: "/images/treatment-shirodhara.jpg",
        afterImage: "/images/treatment-shirodhara.jpg",
        beforeAlt:
          "Muted pre-ritual view of the Ayurvedic Shirodhara therapy suite prior to warm botanical infusion",
        afterAlt:
          "Warm candlelit Ayurvedic Shirodhara ritual with brass pot pouring herbal oil over copper basin",
        notes:
          "Rebalanced hard-water cuticle dryness with slow-steeped bhringraj and brahmi oil followed by a honey-hibiscus steam seal.",
      },
      {
        id: "case-kansa",
        title: "Kansa Wand Lymphatic Lift & Kumkumadi Glow",
        category: "Ayurvedic Skin & Kansa",
        duration: "75 Minutes · Sanctuary Room",
        stylistName: "Vasudha Iyer",
        beforeLabel: "Untoned Canvas",
        afterLabel: "Saffron Radiance",
        beforeImage: "/images/treatment-facial.jpg",
        afterImage: "/images/treatment-facial.jpg",
        beforeAlt:
          "Muted pre-ritual flatlay of brass Kansa wand, dried roses, and saffron oil before facial therapy",
        afterAlt:
          "Warm radiant flatlay of brass Kansa wand, dried damask rosebuds, and saffron nectar elixir",
        notes:
          "Targeted jawline and brow marma drainage using our warmed copper-tin Kansa wand and pure Pampore saffron nectar.",
      },
      {
        id: "case-mehndi",
        title: "Unadorned Hands to Deep Sojat Bridal Mandala",
        category: "Mehndi, Nails & Brows",
        duration: "2.5 Hours · Courtyard",
        stylistName: "Rukhsar Begum",
        beforeLabel: "Initial Outline",
        afterLabel: "48-Hr Rich Stain",
        beforeImage: "/images/wedding-details.jpg",
        afterImage: "/images/wedding-details.jpg",
        beforeAlt:
          "Muted early-stage view of bridal mehndi motifs and mogra floral garlands",
        afterAlt:
          "Deep maroon 48-hour Sojat bridal mehndi stain paired with antique brass kaleere and fresh mogra garlands",
        notes:
          "Hand-piped jharokha motifs using triple-sifted Sojat henna leaves, clove-lemon steam sealing, and almond cuticle care.",
      },
    ] satisfies TransformationCase[],
    gallery: [
      {
        id: "gal-salon",
        title: "The Sunlit C-Scheme Sanctuary",
        category: "Architecture",
        caption:
          "Hand-carved teak jharokha mirrors and breathable lime-washed walls bathed in morning Jaipur light.",
        image: "/images/hero-salon.jpg",
        alt: "Heritage Indian salon interior with carved teak arched mirrors and linen curtains",
        aspectClass: "md:col-span-2 aspect-[16/9]",
      },
      {
        id: "gal-silhouette",
        title: "Mogra Gajra & Handloom Tussar Drape",
        category: "Bridal Craft",
        caption:
          "Backlit study of fresh jasmine weaving and translucent handloom tussar pleating.",
        image: "/images/portrait-silhouette.jpg",
        alt: "Backlit silhouette of woman in handloom tussar saree with fresh mogra garland in her braided bun",
        aspectClass: "aspect-square",
      },
      {
        id: "gal-botanical",
        title: "Morning Apothecary Compounding",
        category: "Botanicals",
        caption:
          "Hammered copper mortar, Mysore sandalwood, and vetiver roots steeped weekly in small batches.",
        image: "/images/botanical-ritual.jpg",
        alt: "Copper mortar and pestle with amber oil bottles, sandalwood sticks, and vetiver leaves",
        aspectClass: "aspect-square",
      },
      {
        id: "gal-wedding",
        title: "Sojat Mehndi & Brass Kaleere",
        category: "Heritage Details",
        caption:
          "Organic henna artistry paired with antique temple kaleere and hand-strung jasmine.",
        image: "/images/wedding-details.jpg",
        alt: "Close-up of mehndi-adorned bridal hands holding brass kaleere and fresh white mogra flowers",
        aspectClass: "aspect-[4/5]",
      },
      {
        id: "gal-bridal",
        title: "The Trousseau Dressing Table",
        category: "Bridal Suite",
        caption:
          "Crimson Banarasi silk, kundan heirlooms, and Kannauj attar prepared before the pheras.",
        image: "/images/bridal-atelier.jpg",
        alt: "Crimson and gold silk saree beside brass tray of kundan jewellery and perfume bottle",
        aspectClass: "aspect-[4/3]",
      },
      {
        id: "gal-colonnade",
        title: "Editorial Movement & Silhouette",
        category: "Hair & Styling",
        caption:
          "Clean architectural tailoring and effortless texture designed for contemporary Indian celebrations.",
        image: "/images/portrait-editorial.jpg",
        alt: "Editorial portrait of figure walking through grand stone colonnade in flowing indigo linen coat",
        aspectClass: "aspect-[3/4]",
      },
    ] satisfies GalleryItem[],
  },
  stylists: {
    eyebrow: "The Atelier Guild",
    title: "Master Stylists & Ritualists",
    subtitle:
      "Every chair is led by a specialist trained in heritage Indian beauty, Ayurvedic aesthetics, or contemporary hair architecture.",
    profiles: [
      {
        id: "meenakshi",
        name: "Meenakshi Rathore",
        role: "Founder & Principal Bridal Director",
        experience: "14 Years · Jaipur & Udaipur",
        languages: "Hindi, English, Marwari",
        signatureRitual: "Signature Heritage Bridal Makeup & Hair",
        bio: "Trained in classical aesthetics and skin-first editorial artistry, Meenakshi designs breathable bridal looks that honour heirloom textiles, kundan jewellery, and natural skin luminosity.",
        image: "/images/portrait-silhouette.jpg",
        imageAlt:
          "Editorial silhouette portrait of Meenakshi Rathore showcasing traditional mogra hair weaving and handloom saree drape",
        featured: true,
      },
      {
        id: "kabir",
        name: "Kabir Malhotra",
        role: "Senior Hair Architect & Colourist",
        experience: "10 Years · Mumbai & Jaipur",
        languages: "Hindi, English, Punjabi",
        signatureRitual: "Cinnamon & Chestnut Hand-Painted Balayage",
        bio: "Celebrated for low-maintenance dimensional colour tailored to dark Indian hair bases and precision dry-cut shaping that air-dries gracefully.",
        image: "/images/portrait-editorial.jpg",
        imageAlt:
          "Editorial portrait of Kabir Malhotra walking beneath heritage stone arches",
      },
      {
        id: "vasudha",
        name: "Vasudha Iyer",
        role: "Lead Ayurvedic Aesthetician",
        experience: "9 Years · Kerala & Rajasthan",
        languages: "English, Hindi, Tamil",
        signatureRitual: "Kansa Wand Marma Lift Facial",
        bio: "Pairs traditional Kerala marma acupressure with freshly steeped Pampore saffron, sandalwood, and vetiver formulations for sensitive and bridal skin.",
        image: "/images/treatment-facial.jpg",
        imageAlt:
          "Kansa bronze facial wand, dried rosebuds, and saffron elixir used by Vasudha Iyer",
      },
      {
        id: "rukhsar",
        name: "Rukhsar Begum",
        role: "Heritage Mehndi & Draping Master",
        experience: "12 Years · Shekhawati & Jaipur",
        languages: "Hindi, Urdu, English",
        signatureRitual: "Organic Sojat Bridal Mehndi (Hands & Feet)",
        bio: "Third-generation henna artist known for fine jharokha motifs, fresh mogra hair weaving, and crisp wrinkle-free Banarasi and Kanjeevaram pleating.",
        image: "/images/wedding-details.jpg",
        imageAlt:
          "Intricate organic Sojat bridal mehndi and brass kaleere crafted by Rukhsar Begum",
      },
    ] satisfies StylistProfile[],
  },
  testimonials: {
    eyebrow: "Guest Reflections",
    title: "Words from brides & patrons.",
    subtitle:
      "From intimate Jaipur morning ceremonies to destination palace celebrations across Rajasthan.",
    items: [
      {
        id: "test-1",
        quote:
          "Meenakshi gave me the exact breathable glow I wished for—twelve hours through pheras and outdoor portraits, my skin still looked like skin and my Kanjeevaram pleats never shifted an inch.",
        guestName: "Nandini Singhania",
        occasion: "Winter Heritage Wedding",
        city: "Jaipur",
        ritual: "The Royal Jaipur Bridal Suite",
      },
      {
        id: "test-2",
        quote:
          "Three days before my sangeet, Vasudha’s Kansa Wand and Kumkumadi ritual took away all my travel fatigue. Even without foundation, my complexion felt calm, lifted, and deeply hydrated.",
        guestName: "Arundhati Menon",
        occasion: "Sangeet & Pre-Bridal Prep",
        city: "Udaipur",
        ritual: "Kumkumadi Saffron Radiance Therapy",
      },
      {
        id: "test-3",
        quote:
          "Rukhsar’s Sojat mehndi turned a rich mahogany within 36 hours without a single drop of harsh chemical oil, and her double-dupatta pinning felt weightless all evening.",
        guestName: "Zoya Qureshi",
        occasion: "Nikah & Reception",
        city: "New Delhi",
        ritual: "Organic Sojat Bridal Mehndi",
      },
      {
        id: "test-4",
        quote:
          "Kabir completely transformed my frizz-prone waves with a honey-hibiscus repair spa and subtle cinnamon ribbons that still look natural four months later.",
        guestName: "Radhika Agarwal",
        occasion: "Seasonal Hair Care",
        city: "Jaipur",
        ritual: "Cinnamon & Chestnut Balayage",
      },
    ] satisfies TestimonialItem[],
  },
  bridalEditions: {
    eyebrow: "Transparent Trousseau Packages",
    title: "Bridal & Festive Editions",
    subtitle:
      "Multi-ritual itineraries tailored to Indian wedding timelines—available in our private C-Scheme courtyard wing or on-location at your venue.",
    studioLabel: "At Jaipur Atelier",
    destinationLabel: "Destination & Palace Venue",
    destinationNote:
      "Destination pricing includes travel within Jaipur/Udaipur city limits and senior assistant kit setup.",
    packages: [
      {
        id: "pkg-haldi",
        name: "Haldi & Mehndi Radiance",
        editionTag: "2-Day Pre-Wedding",
        studioPriceInr: 14900,
        destinationPriceInr: 21500,
        sessions: "2 Visits · 5 Hours Total",
        description:
          "Prepares skin and hair naturally ahead of ceremonies with organic henna and cooling botanicals.",
        inclusions: [
          "Kumkumadi Saffron Radiance Therapy (75 min)",
          "Organic Sojat Bridal Mehndi — Hands & Feet",
          "Bhringraj Hot Oil Champi & Silk Blowout",
          "Almond Oil Manicure & Rose-Salt Pedicure",
        ],
      },
      {
        id: "pkg-royal",
        name: "The Royal Bridal Suite",
        editionTag: "Complete Trousseau",
        studioPriceInr: 42000,
        destinationPriceInr: 58000,
        sessions: "4 Visits + Wedding Day",
        highlighted: true,
        description:
          "Our flagship itinerary led by Principal Director Meenakshi Rathore with dedicated bridal wing hospitality.",
        inclusions: [
          "1-on-1 Bridal Consultation & Full Look Trial",
          "Kansa Marma Lift + Kumkumadi Prep Series",
          "Organic Sojat Bridal Mehndi & Nail Rituals",
          "Wedding Day Makeup, Mogra Hair & Draping",
        ],
      },
      {
        id: "pkg-sangeet",
        name: "Sangeet & Cocktail Atelier",
        editionTag: "Evening Celebration",
        studioPriceInr: 22500,
        destinationPriceInr: 31000,
        sessions: "Trial + Event Day",
        description:
          "Sculpted hair, luminous evening artistry, and effortless drape pinning built for hours of music and dance.",
        inclusions: [
          "Pre-Event Silk Hydration Facial (48 hrs prior)",
          "Sangeet Soft-Focus Makeup & Textured Hair",
          "Heirloom Saree or Lehenga Double-Draping",
          "Curated Touch-Up Lip & Kohl Kit to Keep",
        ],
      },
    ] satisfies BridalPackage[],
  },
  faq: {
    eyebrow: "Before Your Visit",
    title: "Frequently Asked Questions",
    subtitle:
      "Clear answers on bridal trials, organic botanicals, destination teams, and appointment rescheduling.",
    items: [
      {
        id: "faq-trial",
        question: "How far in advance should I book a bridal trial or wedding date?",
        answer:
          "For peak winter wedding dates (November–February), we recommend reserving your trial 6 to 8 weeks in advance. Once your trial look is finalized, a 30% booking deposit locks your wedding-day team and private bridal courtyard wing.",
      },
      {
        id: "faq-mehndi",
        question: "Is your Sojat mehndi 100% organic and safe for sensitive skin?",
        answer:
          "Yes. We triple-sift fresh Sojat henna leaves in-house and blend them solely with eucalyptus oil, clove essential oil, lemon juice, and jaggery. We never use black henna, PPD, synthetic dyes, or chemical accelerators.",
      },
      {
        id: "faq-facial-timing",
        question: "When should I schedule a Kansa facial or Kumkumadi ritual before an event?",
        answer:
          "For Kansa Wand Marma Lift and Kumkumadi Saffron Radiance facials, 48 to 72 hours prior to your ceremony gives the best lifted, rested glow with zero post-exfoliation sensitivity.",
      },
      {
        id: "faq-destination",
        question: "Do your artisans travel for destination weddings outside Jaipur?",
        answer:
          "Yes. Our bridal and draping teams travel across Udaipur, Jodhpur, Pushkar, Delhi NCR, and destination palace venues. Switch the Bridal Editions toggle to Destination to view transparent on-location rates.",
      },
      {
        id: "faq-reschedule",
        question: "What is your cancellation and rescheduling policy?",
        answer:
          "Individual salon rituals can be rescheduled up to 12 hours before your slot at no charge via WhatsApp. Bridal package dates may be shifted once within 90 days subject to artisan availability.",
      },
    ] satisfies FaqItem[],
  },
  booking: {
    eyebrow: "Appointment Concierge",
    title: "Reserve Your Chair",
    subtitle:
      "Complete your details below to prepare a formatted WhatsApp booking brief directly to our C-Scheme reception desk.",
    timeSlots: [
      "10:00 AM",
      "11:30 AM",
      "1:30 PM",
      "3:30 PM",
      "5:00 PM",
      "6:30 PM",
    ],
    visitNotes:
      "Walk-ins are warmly welcomed for brow threading and express champi rituals; bridal trials and Kansa facials require prior reservation.",
  },
  footer: {
    editorialNote:
      "Crafted as a living sanctuary of Indian botanicals, quiet hospitality, and unhurried salon craft in C-Scheme, Jaipur.",
    copyright: "© 2026 Kesar & Silk Atelier. All rights reserved.",
  },
};

export type SiteConfig = typeof siteConfig;
