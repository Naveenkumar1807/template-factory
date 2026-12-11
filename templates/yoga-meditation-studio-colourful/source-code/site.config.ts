export type AccentKey = "saffron" | "magenta" | "peacock" | "turmeric";

export type ThemePalette = {
  canvas: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  border: string;
  saffron: string;
  magenta: string;
  peacock: string;
  turmeric: string;
  terracotta: string;
};

export type PracticeChapter = {
  id: string;
  number: string;
  title: string;
  sanskrit: string;
  subtitle: string;
  description: string;
  rhythmNote: string;
  duration: string;
  intensity: string;
  accent: AccentKey;
  image: string;
  imageAlt: string;
  highlights: string[];
};

export type ClassSession = {
  id: string;
  time: string;
  duration: string;
  title: string;
  sanskritTag: string;
  discipline: "Ashtanga & Hatha" | "Pranayama & Breath" | "Dhyana & Nada" | "Restorative & Yin";
  level: "Open to All" | "Foundational" | "Intermediate" | "Deep Silence";
  days: ("Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun")[];
  instructor: string;
  room: string;
  spotsLeft: number;
  dropInInr: number;
  accent: AccentKey;
};

export type PassOption = {
  id: string;
  name: string;
  priceInr: number;
  validity: string;
  note: string;
  accent: AccentKey;
};

export type InstructorProfile = {
  id: string;
  name: string;
  honorific: string;
  role: string;
  lineage: string;
  experienceYears: number;
  teachingHours: string;
  languages: string[];
  specialties: string[];
  bio: string;
  quote: string;
  portrait: string;
  portraitAlt: string;
  accent: AccentKey;
};

export type RetreatPackage = {
  id: string;
  title: string;
  location: string;
  dates: string;
  duration: string;
  priceTwinInr: number;
  priceSingleInr: number;
  seatsLeft: number;
  accent: AccentKey;
  image: string;
  imageAlt: string;
  summary: string;
  dailyFlow: string[];
  inclusions: string[];
};

export type TestimonialItem = {
  id: string;
  name: string;
  city: string;
  practiceTag: string;
  monthsPracticing: string;
  quote: string;
  accent: AccentKey;
};

export type BreathPreset = {
  id: string;
  name: string;
  sanskrit: string;
  inhaleSec: number;
  holdSec: number;
  exhaleSec: number;
  benefit: string;
  accent: AccentKey;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const siteConfig = {
  brand: {
    name: "Prana Vihara",
    tagline: "Yoga, Pranayama & Dhyana Shala",
    city: "Indiranagar, Bengaluru",
    established: "Est. 2018 · 100 Feet Road Courtyard",
    logoSubtext: "Sadhana · Lineage · Stillness",
  },

  seo: {
    title: "Prana Vihara — Yoga, Pranayama & Meditation Shala in Bengaluru",
    description:
      "A sunlit courtyard shala in Indiranagar, Bengaluru offering classical Hatha, Mysore Ashtanga, Pranayama, Nada Sound Bath & Indian Yoga Retreats in Coorg and Rishikesh.",
    siteUrl: "https://pranavihara.example.in",
    ogImage: "/images/hero-shala.jpg",
    keywords: [
      "Yoga Studio Bengaluru",
      "Meditation Shala Indiranagar",
      "Pranayama Classes India",
      "Mysore Ashtanga Yoga",
      "Coorg Yoga Retreat",
      "Rishikesh Meditation Retreat",
    ],
  },

  theme: {
    defaultMode: "light" as "light" | "dark",
    lightLabel: "Morning Shala",
    darkLabel: "Sandhya Dhyana",
    light: {
      canvas: "#FDF8F2",
      surface: "#F6ECE0",
      card: "#FFFFFF",
      ink: "#1E1633",
      muted: "#5C516E",
      border: "#E6D5C3",
      saffron: "#EA580C",
      magenta: "#C0267E",
      peacock: "#0284C7",
      turmeric: "#CA8A04",
      terracotta: "#C2410C",
    } satisfies ThemePalette,
    dark: {
      canvas: "#120E1F",
      surface: "#1B152D",
      card: "#241C3B",
      ink: "#FAF4EC",
      muted: "#B6ABC9",
      border: "#362B54",
      saffron: "#FB923C",
      magenta: "#F472B6",
      peacock: "#38BDF8",
      turmeric: "#FACC15",
      terracotta: "#F97316",
    } satisfies ThemePalette,
  },

  navigation: {
    links: [
      { label: "Practice", href: "#practice" },
      { label: "Schedule", href: "#schedule" },
      { label: "Acharyas", href: "#acharyas" },
      { label: "Retreats", href: "#retreats" },
      { label: "Sangha", href: "#sangha" },
      { label: "Visit", href: "#visit" },
    ],
    ctaLabel: "Book Trial Mat",
    ctaHref: "#visit",
  },

  contact: {
    phoneDisplay: "+91 98450 72318",
    whatsappNumber: "919845072318",
    whatsappDefaultMessage:
      "Namaste Prana Vihara! I would love to reserve a trial yoga or meditation mat this week.",
    email: "namaste@pranavihara.example.in",
    instagramHandle: "@pranaviharashala",
    addressLines: [
      "No. 412, 12th Main, HAL 2nd Stage",
      "Off 100 Feet Road, Indiranagar",
      "Bengaluru, Karnataka 560038",
    ],
    landmark: "Opposite Mango Tree Courtyard, 4 min walk from Indiranagar Metro",
    timings: [
      { label: "Morning Sadhana", value: "06:00 AM – 10:30 AM" },
      { label: "Midday Breath & Study", value: "11:30 AM – 03:30 PM" },
      { label: "Sandhya & Sound Bath", value: "05:30 PM – 08:45 PM" },
      { label: "Sunday Kirtan & Silence", value: "07:00 AM – 12:30 PM" },
    ],
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Indiranagar+100+Feet+Road+Bengaluru+560038&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Indiranagar+100+Feet+Road+Bengaluru+560038",
  },

  hero: {
    locationLine: "12th Main Courtyard · Indiranagar, Bengaluru",
    headline: "Breathe in colour. Move into stillness.",
    subheadline:
      "A terracotta-and-teak courtyard shala where classical Mysore Ashtanga, gentle pranayama, and bronze-bowl dhyana meet daily urban rhythm.",
    primaryCta: "Reserve Trial Class — ₹499",
    secondaryCta: "Explore Today's Schedule",
    heroImage: "/images/hero-shala.jpg",
    heroImageAlt:
      "Sunlit open-air Indian yoga shala with terracotta arches, bougainvillea flowers, and indigo and saffron handwoven mats",
    liveRibbonTitle: "Today at the Shala",
    liveRibbonSubtitle: "Small batches capped at 14 handwoven cotton mats",
    liveSlots: [
      { time: "06:30 AM", name: "Mysore Ashtanga", teacher: "Ananya Rao", accent: "saffron" as AccentKey },
      { time: "08:15 AM", name: "Nadi Shodhana & Breath", teacher: "Kabir Menon", accent: "peacock" as AccentKey },
      { time: "06:15 PM", name: "Sandhya Vinyasa Flow", teacher: "Meera Iyer", accent: "magenta" as AccentKey },
      { time: "07:45 PM", name: "Bronze Bowl Yoga Nidra", teacher: "Dev Kulkarni", accent: "turmeric" as AccentKey },
    ],
  },

  practiceStory: {
    eyebrow: "Chapter 01 · The Four Pillars",
    heading: "One courtyard, four rhythms of Indian practice.",
    intro:
      "We do not treat yoga as an indoor workout. Every session begins with unhurried breath arrival, natural cross-ventilation through carved wooden jali screens, and lineage-rooted guidance tailored to your body.",
    stickyNoteTitle: "How a 75-minute session unfolds",
    stickyNoteSteps: [
      { label: "00–10m", text: "Shanti arrival, palm warmth & nadi awareness" },
      { label: "10–55m", text: "Alignment-led asana or rhythmic kumbhaka" },
      { label: "55–75m", text: "Singing bowl shavasana & tulsi-ginger chai" },
    ],
    chapters: [
      {
        id: "hatha-ashtanga",
        number: "01",
        title: "Classical Hatha & Mysore Ashtanga",
        sanskrit: "हठ · अष्टाङ्ग",
        subtitle: "Strength built slowly through breath-synchronized posture",
        description:
          "Led morning Mysore self-practice and structured Hatha alignment classes that build spine resilience, shoulder mobility, and calm focus without loud mirrors or gym haste.",
        rhythmNote: "Ujjayi breath · Hands-on verbal & prop alignment",
        duration: "75 mins",
        intensity: "Moderate to Dynamic",
        accent: "saffron",
        image: "/images/hero-shala.jpg",
        imageAlt: "Terracotta arched yoga hall bathed in morning sunlight with cotton mats",
        highlights: [
          "Handloom Mysore cotton rugs & cork blocks provided",
          "Progressive sequences adapted for stiffness, desk posture & knees",
          "Max 14 mats per teacher for attentive guidance",
        ],
      },
      {
        id: "pranayama-dhyana",
        number: "02",
        title: "Pranayama & Silent Dhyana",
        sanskrit: "प्राणायाम · ध्यान",
        subtitle: "Reclaim a quiet nervous system before the city wakes",
        description:
          "Structured breathwork combining anuloma-viloma, bhramari humming, and seated vipassana on indigo-dyed kapok bolsters—designed for overworked minds and restless sleep.",
        rhythmNote: "4:4:8 cadence · Floor & teak chair seating available",
        duration: "50 mins",
        intensity: "Gentle & Grounding",
        accent: "peacock",
        image: "/images/pranayama-hall.jpg",
        imageAlt: "Pranayama meditation hall with indigo bolsters, bronze bowl, lit brass diya, and saffron platform",
        highlights: [
          "Taught in Kaivalyadhama-inspired progressive ratios",
          "Zero prior meditation experience required",
          "Ideal for tech founders, physicians, parents & students",
        ],
      },
      {
        id: "nada-nidra",
        number: "03",
        title: "Nada Sound Bath & Yoga Nidra",
        sanskrit: "नाद · योग निद्रा",
        subtitle: "Deep evening acoustic rest under warm brass lantern light",
        description:
          "Lie wrapped in cotton bolsters while hand-hammered Himalayan bronze singing bowls, tingsha chimes, and guided body-rotation yoga nidra dissolve accumulated fatigue.",
        rhythmNote: "432Hz bronze overtones · Guided 31-point rotation",
        duration: "60 mins",
        intensity: "Zero-Effort Restorative",
        accent: "magenta",
        image: "/images/sound-ritual.svg",
        imageAlt: "Illustration of hammered bronze singing bowls, tingsha chimes, rudraksha mala, and marigold petals",
        highlights: [
          "45 minutes of Yoga Nidra equals hours of restorative rest",
          "Warm sandalwood & vetiver eye pillows provided",
          "Perfect post-work transition every Tuesday, Thursday & Sunday",
        ],
      },
      {
        id: "restorative-yin",
        number: "04",
        title: "Therapeutic Yin & Women's Rhythm",
        sanskrit: "शान्ति · सन्तुलन",
        subtitle: "Slow fascia release, hip opening & hormonal equilibrium",
        description:
          "Long-held supported postures using organic cotton bolsters and wall ropes to nourish joints, ease lower-back tension, and cultivate patient inner listening.",
        rhythmNote: "3–5 min supported holds · Warm herbal infusion after class",
        duration: "65 mins",
        intensity: "Slow & Therapeutic",
        accent: "turmeric",
        image: "/images/pranayama-hall.jpg",
        imageAlt: "Calm teak and terracotta meditation platform with warm sunlight",
        highlights: [
          "Prop-rich sequences safe for beginners & seniors",
          "Dedicated Saturday morning cycle-aware flow batch",
          "Includes personal home-practice posture sheet",
        ],
      },
    ] satisfies PracticeChapter[],
  },

  scheduleSection: {
    eyebrow: "Chapter 02 · Daily Timetable & Passes",
    heading: "Reserve a mat that fits your morning or dusk.",
    description:
      "Filter by practice style or day of week. Tap any session to pre-fill your WhatsApp mat reservation or pick a flexible monthly pass in INR.",
    passTitle: "Shala Passes (INR)",
    passes: [
      {
        id: "trial",
        name: "First Courtyard Trial",
        priceInr: 499,
        validity: "Single session · Mat included",
        note: "Includes post-class tulsi-ginger chai",
        accent: "saffron",
      },
      {
        id: "monthly-8",
        name: "8-Class Rhythm Pack",
        priceInr: 3600,
        validity: "Valid 45 days",
        note: "₹450 / session · Any morning or evening batch",
        accent: "peacock",
      },
      {
        id: "unlimited",
        name: "Unlimited Sadhana Pass",
        priceInr: 5400,
        validity: "30 days unlimited",
        note: "All classes + Sunday Sound Bath access",
        accent: "magenta",
      },
    ] satisfies PassOption[],
    sessions: [
      {
        id: "mysore-early",
        time: "06:30 AM",
        duration: "75m",
        title: "Mysore Style Ashtanga",
        sanskritTag: "Self-Paced Guided",
        discipline: "Ashtanga & Hatha",
        level: "Open to All",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        instructor: "Ananya Rao",
        room: "Courtyard Shala",
        spotsLeft: 4,
        dropInInr: 650,
        accent: "saffron",
      },
      {
        id: "prana-sunrise",
        time: "08:15 AM",
        duration: "50m",
        title: "Nadi Shodhana & Morning Dhyana",
        sanskritTag: "Breath + Stillness",
        discipline: "Pranayama & Breath",
        level: "Open to All",
        days: ["Mon", "Wed", "Fri", "Sat"],
        instructor: "Kabir Menon",
        room: "Indigo Alcove",
        spotsLeft: 6,
        dropInInr: 550,
        accent: "peacock",
      },
      {
        id: "hatha-alignment",
        time: "09:30 AM",
        duration: "75m",
        title: "Iyengar-Inspired Spine & Hip Hatha",
        sanskritTag: "Props & Precision",
        discipline: "Ashtanga & Hatha",
        level: "Foundational",
        days: ["Tue", "Thu", "Sat", "Sun"],
        instructor: "Meera Iyer",
        room: "Courtyard Shala",
        spotsLeft: 5,
        dropInInr: 650,
        accent: "saffron",
      },
      {
        id: "yin-fascia",
        time: "11:30 AM",
        duration: "65m",
        title: "Midday Restorative Yin & Wall Ropes",
        sanskritTag: "Slow Release",
        discipline: "Restorative & Yin",
        level: "Open to All",
        days: ["Mon", "Wed", "Fri"],
        instructor: "Meera Iyer",
        room: "Indigo Alcove",
        spotsLeft: 7,
        dropInInr: 600,
        accent: "turmeric",
      },
      {
        id: "sandhya-vinyasa",
        time: "06:15 PM",
        duration: "70m",
        title: "Sandhya Prana Flow",
        sanskritTag: "Breath-Led Movement",
        discipline: "Ashtanga & Hatha",
        level: "Intermediate",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        instructor: "Ananya Rao",
        room: "Courtyard Shala",
        spotsLeft: 3,
        dropInInr: 650,
        accent: "magenta",
      },
      {
        id: "kumbhaka-breath",
        time: "07:30 PM",
        duration: "45m",
        title: "Unwind Pranayama & Bhramari",
        sanskritTag: "Nervous System Reset",
        discipline: "Pranayama & Breath",
        level: "Open to All",
        days: ["Mon", "Wed", "Fri"],
        instructor: "Kabir Menon",
        room: "Indigo Alcove",
        spotsLeft: 5,
        dropInInr: 550,
        accent: "peacock",
      },
      {
        id: "bronze-nidra",
        time: "07:45 PM",
        duration: "60m",
        title: "Bronze Singing Bowl & Yoga Nidra",
        sanskritTag: "Acoustic Deep Rest",
        discipline: "Dhyana & Nada",
        level: "Deep Silence",
        days: ["Tue", "Thu", "Sun"],
        instructor: "Dev Kulkarni",
        room: "Courtyard Shala",
        spotsLeft: 2,
        dropInInr: 750,
        accent: "magenta",
      },
      {
        id: "sunday-satsang",
        time: "08:00 AM",
        duration: "90m",
        title: "Sunday Gentle Hatha + Nada Chanting",
        sanskritTag: "Community Sadhana",
        discipline: "Dhyana & Nada",
        level: "Open to All",
        days: ["Sun"],
        instructor: "Dev Kulkarni",
        room: "Courtyard Shala",
        spotsLeft: 4,
        dropInInr: 700,
        accent: "turmeric",
      },
    ] satisfies ClassSession[],
  },

  instructorsSection: {
    eyebrow: "Chapter 03 · Acharya Lineage",
    heading: "Teachers who practice alongside you.",
    intro:
      "Every Prana Vihara acharya has trained for over a decade in Mysore, Lonavala, Chennai, or Rishikesh traditions—bringing patient, injury-literate guidance to modern urban bodies.",
    instructors: [
      {
        id: "ananya",
        name: "Ananya Rao",
        honorific: "Lead Ashtanga & Hatha Acharya",
        role: "Founder & Mysore Program Director",
        lineage: "KPJAYI Mysore Tradition · E-RYT 500",
        experienceYears: 14,
        teachingHours: "6,200+ hrs",
        languages: ["English", "Kannada", "Hindi"],
        specialties: ["Mysore Ashtanga", "Spine & Shoulder Mobility", "Sanskrit Chanting"],
        bio: "After nine seasons studying in Gokulam, Mysore, Ananya founded Prana Vihara to recreate an unhurried neighbourhood shala in Bengaluru—free of mirrors, timers, or competitive fitness culture.",
        quote: "Steady effort without aggression is where real flexibility begins.",
        portrait: "/images/instructor-ananya.svg",
        portraitAlt: "Illustrated editorial portrait of Acharya Ananya Rao in saffron handloom",
        accent: "saffron",
      },
      {
        id: "kabir",
        name: "Kabir Menon",
        honorific: "Pranayama & Dhyana Teacher",
        role: "Breathwork & Meditation Lead",
        lineage: "Kaivalyadhama Lonavala · Vipassana 10-Day Mentor",
        experienceYears: 11,
        teachingHours: "4,400+ hrs",
        languages: ["English", "Malayalam", "Hindi"],
        specialties: ["Nadi Shodhana", "Breath Retention (Kumbhaka)", "Seated Meditation"],
        bio: "Formerly an acoustic engineer, Kabir spent five years at Kaivalyadhama Institute researching pranayama physiology. His sessions bridge classical yogic texts with clear, practical stress recovery.",
        quote: "When the exhale lengthens gently, the anxious mind loses its urgency.",
        portrait: "/images/instructor-kabir.svg",
        portraitAlt: "Illustrated editorial portrait of Acharya Kabir Menon in indigo and magenta",
        accent: "magenta",
      },
      {
        id: "meera",
        name: "Meera Iyer",
        honorific: "Therapeutic Hatha & Yin Guide",
        role: "Restorative & Women's Wellness Lead",
        lineage: "Krishnamacharya Yoga Mandiram (KYM) Chennai",
        experienceYears: 12,
        teachingHours: "5,100+ hrs",
        languages: ["English", "Tamil", "Kannada"],
        specialties: ["Viniyoga Therapy", "Yin & Fascia Release", "Prenatal & Postnatal"],
        bio: "Trained in the individualized Viniyoga lineage of Chennai, Meera specializes in adapting postures with ropes, bolsters, and breath ratios for desk-bound backs, knees, and hormonal health.",
        quote: "The posture adapts to the student—never the student forced into the posture.",
        portrait: "/images/instructor-meera.svg",
        portraitAlt: "Illustrated editorial portrait of Acharya Meera Iyer in peacock blue",
        accent: "peacock",
      },
      {
        id: "dev",
        name: "Dev Kulkarni",
        honorific: "Nada Yoga & Sound Therapist",
        role: "Sound Bath & Retreat Facilitator",
        lineage: "Rishikesh Nada Vidya & Classical Dhrupad Study",
        experienceYears: 9,
        teachingHours: "3,600+ hrs",
        languages: ["English", "Marathi", "Hindi"],
        specialties: ["Bronze Bowl Sound Bath", "Yoga Nidra", "Kirtan & Mantra"],
        bio: "Dev works with hand-forged Kansa bronze singing bowls from Nepal and Gujarat alongside deep Yoga Nidra scripts to help urban practitioners experience profound acoustic stillness.",
        quote: "Sound gives the wandering intellect a single temple bell to rest inside.",
        portrait: "/images/instructor-dev.svg",
        portraitAlt: "Illustrated editorial portrait of Acharya Dev Kulkarni in turmeric gold",
        accent: "turmeric",
      },
    ] satisfies InstructorProfile[],
  },

  retreatsSection: {
    eyebrow: "Chapter 04 · Seasonal Indian Retreats",
    heading: "Step away from screens into hills, rivers, and coast.",
    intro:
      "Intimate 4-to-6 day residential immersions across India—curated for small sanghas of 14 to 18 guests with sattvic regional cuisine, dawn sadhana, and unhurried silence.",
    retreats: [
      {
        id: "coorg-monsoon",
        title: "Coorg Mist & Silence Immersion",
        location: "Madikeri Coffee Estate, Kodagu, Karnataka",
        dates: "15 – 18 Jan 2027 (4 Days / 3 Nights)",
        duration: "4 Days · 3 Nights",
        priceTwinInr: 24500,
        priceSingleInr: 31500,
        seatsLeft: 5,
        accent: "saffron",
        image: "/images/coorg-retreat.svg",
        imageAlt: "Coorg misty hill yoga pavilion with terracotta roof and reflection pool",
        summary:
          "Wake to cardamom mist in the Western Ghats. Morning Mysore & Pranayama overlooking coffee valleys, Kodava sattvic meals, and half-day mauna (noble silence).",
        dailyFlow: [
          "06:15 AM — Ginger-pepper kahwa & Mysore / Hatha on the estate deck",
          "09:30 AM — Fresh Kodava farm brunch & forest walk",
          "04:30 PM — Restorative Yin & coffee-blossom breathwork",
          "07:30 PM — Bronze bowl Yoga Nidra by lantern light",
        ],
        inclusions: [
          "3 nights teak-verandah estate stay",
          "All sattvic vegetarian farm-to-table meals",
          "6 guided yoga, pranayama & sound sessions",
          "Guided rainforest trail & herbal spa steam",
        ],
      },
      {
        id: "rishikesh-ganga",
        title: "Rishikesh Ganga Nada & Dhyana",
        location: "Tapovan Riverside Shala, Uttarakhand",
        dates: "12 – 17 Feb 2027 (6 Days / 5 Nights)",
        duration: "6 Days · 5 Nights",
        priceTwinInr: 34000,
        priceSingleInr: 43500,
        seatsLeft: 4,
        accent: "magenta",
        image: "/images/rishikesh-retreat.svg",
        imageAlt: "Rishikesh Himalayan foothills, stone ghat steps, and floating diyas on the Ganga",
        summary:
          "Six transformative days beside the emerald Ganga. Deepen kumbhaka pranayama, study Patanjali's Yoga Sutras, and join dusk river aarti & Himalayan trail walks.",
        dailyFlow: [
          "06:00 AM — Shatkarma, Pranayama & Sunrise Ghat Meditation",
          "10:30 AM — Yoga Sutras & breath anatomy study circle",
          "04:30 PM — Classical Hatha alignment & evening aarti by the river",
          "08:00 PM — Guided Nada chanting & silent contemplation",
        ],
        inclusions: [
          "5 nights river-facing stone cottage stay",
          "Dehradun (DED) airport group transfers",
          "All Garhwali sattvic meals & herbal infusions",
          "Printed Yoga Sutras workbook & Rudraksha mala",
        ],
      },
      {
        id: "gokarna-coast",
        title: "Gokarna Cliff Ashtanga & Sea Breath",
        location: "Om Beach Laterite Pavilion, Karnataka",
        dates: "05 – 09 Mar 2027 (5 Days / 4 Nights)",
        duration: "5 Days · 4 Nights",
        priceTwinInr: 28900,
        priceSingleInr: 36900,
        seatsLeft: 6,
        accent: "peacock",
        image: "/images/gokarna-retreat.svg",
        imageAlt: "Gokarna red laterite coastal yoga shala overlooking the Arabian Sea at sunset",
        summary:
          "Practice under coconut palms high above the Arabian Sea. Dynamic morning Ashtanga Primary Series explorations balanced by salty ocean swims and sunset yoga nidra.",
        dailyFlow: [
          "06:30 AM — Sea-breeze Mysore & Surya Namaskar clinic",
          "10:00 AM — Coastal millet breakfast & headland swim",
          "05:00 PM — Hip-opening Yin & sunset coastal meditation",
          "07:45 PM — Starlight bonfire acoustic chanting",
        ],
        inclusions: [
          "4 nights boutique laterite eco-cottages",
          "Coastal Karnataka wholesome meals",
          "2 posture & handstand/vinyasa transition workshops",
          "Guided coastal cliff trek across 4 beaches",
        ],
      },
    ] satisfies RetreatPackage[],
  },

  sanghaSection: {
    eyebrow: "Chapter 05 · Sangha & Breath Pause",
    heading: "Voices from our Indiranagar mats.",
    intro:
      "Over 1,400 Bengaluru residents have stepped through our marigold archway since 2018. Try our interactive 60-second pranayama pacer below while reading what keeps our sangha returning.",
    breathPresets: [
      {
        id: "sama-vritti",
        name: "Sama Vritti",
        sanskrit: "Equal Box Calm",
        inhaleSec: 4,
        holdSec: 4,
        exhaleSec: 4,
        benefit: "Balances focus before morning work or meetings",
        accent: "saffron",
      },
      {
        id: "sandhya-unwind",
        name: "Chandra Bhedana",
        sanskrit: "Lunar Cooling Breath",
        inhaleSec: 4,
        holdSec: 2,
        exhaleSec: 8,
        benefit: "Activates parasympathetic calm & prepares for deep sleep",
        accent: "peacock",
      },
      {
        id: "prana-lift",
        name: "Prana Lift",
        sanskrit: "Gentle Afternoon Clarity",
        inhaleSec: 5,
        holdSec: 3,
        exhaleSec: 6,
        benefit: "Clears midday screen fatigue without extra caffeine",
        accent: "magenta",
      },
    ] satisfies BreathPreset[],
    testimonials: [
      {
        id: "t1",
        name: "Shruti Deshmukh",
        city: "Indiranagar · Product Designer",
        practiceTag: "Mysore Ashtanga",
        monthsPracticing: "18 months",
        quote:
          "Every other studio I tried felt like a noisy fitness bootcamp. Walking past the bougainvillea into Prana Vihara at 6:30 AM completely changed how I carry stress in my shoulders.",
        accent: "saffron",
      },
      {
        id: "t2",
        name: "Arvind Subramanian",
        city: "Domlur · Paediatric Surgeon",
        practiceTag: "Pranayama & Dhyana",
        monthsPracticing: "2 years",
        quote:
          "Kabir's Nadi Shodhana sessions gave me a practical anchor after 12-hour hospital shifts. My resting heart rate dropped and I finally sleep through the night without waking at 3 AM.",
        accent: "peacock",
      },
      {
        id: "t3",
        name: "Nandini Hegde",
        city: "Ulsoor · Classical Vocalist",
        practiceTag: "Nada Sound Bath",
        monthsPracticing: "11 months",
        quote:
          "The bronze singing bowls on Tuesday evenings resonate through the wooden ceiling like a temple sanctum. I walk back to Ulsoor feeling utterly weightless.",
        accent: "magenta",
      },
      {
        id: "t4",
        name: "Rohan & Kavya Nair",
        city: "Koramangala · Architects",
        practiceTag: "Coorg Retreat",
        monthsPracticing: "Retreat Guests",
        quote:
          "Four days in Coorg with zero phone notifications, warm Kodava food, and dawn pranayama in the mist felt worth a whole month of vacation.",
        accent: "turmeric",
      },
    ] satisfies TestimonialItem[],
    faqs: [
      {
        id: "faq-1",
        question: "I have never done yoga and cannot touch my toes. Which class should I start with?",
        answer:
          "Start with either the 09:30 AM Iyengar-Inspired Spine & Hip Hatha, the 11:30 AM Restorative Yin, or the 08:15 AM Nadi Shodhana & Dhyana. Our teachers adapt every posture with cotton bolsters, wooden blocks, and wall ropes.",
      },
      {
        id: "faq-2",
        question: "Do I need to bring my own yoga mat or props?",
        answer:
          "No. We provide washed Mysore handloom cotton dhurries over cork base mats, organic kapok bolsters, wooden blocks, straps, and sandalwood eye pillows at no extra charge.",
      },
      {
        id: "faq-3",
        question: "How does Mysore-style Ashtanga work for beginners?",
        answer:
          "Unlike a led group fitness class, Mysore style means each student moves at the pace of their own breath while Ananya walks the room giving 1-on-1 adjustments and gradually teaching the sequence posture by posture.",
      },
      {
        id: "faq-4",
        question: "Are retreats suitable for solo travellers?",
        answer:
          "Yes—roughly 70% of our Coorg, Rishikesh, and Gokarna retreat guests arrive solo. You can choose a private room or be thoughtfully paired in a twin-share cottage.",
      },
      {
        id: "faq-5",
        question: "What is your pause policy if I travel for work?",
        answer:
          "Unlimited Sadhana Passes (30 days) can be paused once for up to 10 days on WhatsApp notice before your travel dates, and 8-Class packs carry a generous 45-day validity.",
      },
    ] satisfies FaqItem[],
  },

  bookingSection: {
    eyebrow: "Chapter 06 · Visit the Courtyard",
    heading: "Step onto a mat this week.",
    intro:
      "Submit your preferred session or retreat below to generate an instant Sadhana Pass reference and open a pre-filled WhatsApp confirmation with our studio desk.",
    whatsappButtonLabel: "Chat on WhatsApp",
  },

  footer: {
    mantra: "स्थिरसुखमासनम् · Steadiness and ease in every posture.",
    copyright: "© 2026 Prana Vihara Shala, Indiranagar. Customisable Next.js Template.",
    quickNote: "All copy, schedules, retreats, INR tariffs & colours editable in site.config.ts.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
