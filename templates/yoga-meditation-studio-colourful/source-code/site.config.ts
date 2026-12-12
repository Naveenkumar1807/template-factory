export type ThemePalette = {
  canvas: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  border: string;
  saffron: string;
  onSaffron: string;
};

export type TrustMetric = {
  label: string;
  detail: string;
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
  image: string;
  imageAlt: string;
  highlights: string[];
};

export type ClassSession = {
  id: string;
  time: string;
  duration: string;
  title: string;
  discipline: "Ashtanga & Hatha" | "Pranayama & Breath" | "Dhyana & Nada" | "Restorative & Yin";
  level: "Open to All" | "Foundational" | "Intermediate" | "Deep Silence";
  days: ("Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun")[];
  instructor: string;
  room: string;
  spotsLeft: number;
  dropInInr: number;
};

export type InstructorProfile = {
  id: string;
  initials: string;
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
  sanctuaryImage: string;
  sanctuaryImageAlt: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
};

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
};

export type StudioPass = {
  id: string;
  name: string;
  priceInr: number;
  validity: string;
  badge?: string;
  description: string;
  features: string[];
  featured?: boolean;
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
};

export type BreathPreset = {
  id: string;
  name: string;
  sanskrit: string;
  inhaleSec: number;
  holdSec: number;
  exhaleSec: number;
  benefit: string;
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
    logoSubtext: "Sadhana & Stillness",
  },

  seo: {
    title: "Prana Vihara — Yoga, Pranayama & Meditation Shala in Bengaluru",
    description:
      "A sunlit courtyard shala in Indiranagar, Bengaluru offering classical Hatha, Mysore Ashtanga, Pranayama, Nada Sound Bath & Indian Yoga Retreats in Coorg, Rishikesh & Gokarna.",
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
      saffron: "#D95B16",
      onSaffron: "#FFFFFF",
    } satisfies ThemePalette,
    dark: {
      canvas: "#120E1F",
      surface: "#1B152D",
      card: "#241C3B",
      ink: "#FAF4EC",
      muted: "#B6ABC9",
      border: "#362B54",
      saffron: "#FB923C",
      onSaffron: "#120E1F",
    } satisfies ThemePalette,
  },

  navigation: {
    links: [
      { label: "Practice", href: "#practice" },
      { label: "Schedule", href: "#schedule" },
      { label: "Gallery", href: "#gallery" },
      { label: "Pricing", href: "#pricing" },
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
    headline: "Breathe in colour. Move into stillness.",
    subheadline:
      "A sunlit terracotta-and-teak courtyard shala in Indiranagar where classical Mysore Ashtanga, gentle pranayama, and bronze-bowl dhyana meet daily urban rhythm.",
    primaryCta: "Reserve Trial Class — ₹499",
    secondaryCta: "Explore Schedule",
    heroImage: "/images/hero-shala.jpg",
    heroImageAlt:
      "Sunlit open-air Indian yoga shala with terracotta arches, bougainvillea flowers, carved jali screens, and indigo and saffron handwoven mats",
  },

  trustStrip: {
    items: [
      { label: "Yoga Alliance RYS 500", detail: "Certified Classical Curriculum" },
      { label: "KPJAYI & KYM Lineage", detail: "Mysore & Chennai Trained Acharyas" },
      { label: "1,400+ Sangha Members", detail: "Indiranagar Neighbourhood Shala" },
      { label: "Capped at 14 Mats", detail: "Personalised Posture Guidance" },
      { label: "Est. 2018", detail: "Bengaluru · Coorg · Rishikesh" },
    ] satisfies TrustMetric[],
  },

  practiceStory: {
    eyebrow: "The Four Pillars",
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
        image: "/images/hero-shala.jpg",
        imageAlt: "Terracotta arched yoga hall bathed in morning sunlight with handwoven cotton mats",
        highlights: [
          "Handloom Mysore cotton rugs & cork blocks provided",
          "Progressive sequences adapted for stiffness, desk posture & knees",
          "Maximum 14 mats per teacher for attentive guidance",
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
        image: "/images/pranayama-hall.jpg",
        imageAlt:
          "Pranayama meditation hall with indigo bolsters, bronze bowl, lit brass diya, and saffron platform",
        highlights: [
          "Taught in Kaivalyadhama-inspired progressive ratios",
          "Zero prior meditation experience required",
          "Ideal for founders, physicians, parents & students",
        ],
      },
      {
        id: "nada-nidra",
        number: "03",
        title: "Nada Sound Bath & Yoga Nidra",
        sanskrit: "नाद · योग निद्रा",
        subtitle: "Deep evening acoustic rest under warm lantern light",
        description:
          "Lie wrapped in cotton bolsters while hand-hammered Himalayan bronze singing bowls, smooth river stones, and guided body-rotation yoga nidra dissolve accumulated fatigue.",
        rhythmNote: "432Hz bronze overtones · Guided 31-point rotation",
        duration: "60 mins",
        intensity: "Zero-Effort Restorative",
        image: "/images/sound-ritual.jpg",
        imageAlt:
          "Hand-hammered bronze singing bowl with wooden mallet, river stones, and natural linen cloth",
        highlights: [
          "45 minutes of Yoga Nidra equals hours of restorative rest",
          "Warm sandalwood & vetiver eye pillows provided",
          "Held every Tuesday, Thursday & Sunday evening",
        ],
      },
      {
        id: "restorative-yin",
        number: "04",
        title: "Therapeutic Yin & Herbal Recovery",
        sanskrit: "शान्ति · सन्तुलन",
        subtitle: "Slow fascia release, hip opening & restorative equilibrium",
        description:
          "Long-held supported postures using organic cotton bolsters, warm herbal potli compresses, and wall ropes to nourish joints, ease lower-back tension, and cultivate patient inner listening.",
        rhythmNote: "3–5 min supported holds · Warm herbal infusion after class",
        duration: "65 mins",
        intensity: "Slow & Therapeutic",
        image: "/images/abhyanga-restorative.jpg",
        imageAlt:
          "Candlelit restorative pavilion with linen daybed, copper bowl, herbal potli bundles, and garden windows",
        highlights: [
          "Prop-rich sequences safe for beginners & seniors",
          "Dedicated Saturday morning cycle-aware flow batch",
          "Includes personal home-practice posture sheet",
        ],
      },
    ] satisfies PracticeChapter[],
  },

  scheduleSection: {
    eyebrow: "Daily Timetable",
    heading: "Reserve a mat that fits your morning or dusk.",
    description:
      "Filter by practice discipline or day of week. Select any session to pre-fill your courtyard reservation or reach our desk directly on WhatsApp.",
    sessions: [
      {
        id: "mysore-early",
        time: "06:30 AM",
        duration: "75m",
        title: "Mysore Style Ashtanga",
        discipline: "Ashtanga & Hatha",
        level: "Open to All",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        instructor: "Ananya Rao",
        room: "Courtyard Shala",
        spotsLeft: 4,
        dropInInr: 650,
      },
      {
        id: "prana-sunrise",
        time: "08:15 AM",
        duration: "50m",
        title: "Nadi Shodhana & Morning Dhyana",
        discipline: "Pranayama & Breath",
        level: "Open to All",
        days: ["Mon", "Wed", "Fri", "Sat"],
        instructor: "Kabir Menon",
        room: "Indigo Alcove",
        spotsLeft: 6,
        dropInInr: 550,
      },
      {
        id: "hatha-alignment",
        time: "09:30 AM",
        duration: "75m",
        title: "Iyengar-Inspired Spine & Hip Hatha",
        discipline: "Ashtanga & Hatha",
        level: "Foundational",
        days: ["Tue", "Thu", "Sat", "Sun"],
        instructor: "Meera Iyer",
        room: "Courtyard Shala",
        spotsLeft: 5,
        dropInInr: 650,
      },
      {
        id: "yin-fascia",
        time: "11:30 AM",
        duration: "65m",
        title: "Midday Restorative Yin & Wall Ropes",
        discipline: "Restorative & Yin",
        level: "Open to All",
        days: ["Mon", "Wed", "Fri"],
        instructor: "Meera Iyer",
        room: "Indigo Alcove",
        spotsLeft: 7,
        dropInInr: 600,
      },
      {
        id: "sandhya-vinyasa",
        time: "06:15 PM",
        duration: "70m",
        title: "Sandhya Prana Flow",
        discipline: "Ashtanga & Hatha",
        level: "Intermediate",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        instructor: "Ananya Rao",
        room: "Courtyard Shala",
        spotsLeft: 3,
        dropInInr: 650,
      },
      {
        id: "kumbhaka-breath",
        time: "07:30 PM",
        duration: "45m",
        title: "Unwind Pranayama & Bhramari",
        discipline: "Pranayama & Breath",
        level: "Open to All",
        days: ["Mon", "Wed", "Fri"],
        instructor: "Kabir Menon",
        room: "Indigo Alcove",
        spotsLeft: 5,
        dropInInr: 550,
      },
      {
        id: "bronze-nidra",
        time: "07:45 PM",
        duration: "60m",
        title: "Bronze Singing Bowl & Yoga Nidra",
        discipline: "Dhyana & Nada",
        level: "Deep Silence",
        days: ["Tue", "Thu", "Sun"],
        instructor: "Dev Kulkarni",
        room: "Courtyard Shala",
        spotsLeft: 2,
        dropInInr: 750,
      },
      {
        id: "sunday-satsang",
        time: "08:00 AM",
        duration: "90m",
        title: "Sunday Gentle Hatha & Nada Chanting",
        discipline: "Dhyana & Nada",
        level: "Open to All",
        days: ["Sun"],
        instructor: "Dev Kulkarni",
        room: "Courtyard Shala",
        spotsLeft: 4,
        dropInInr: 700,
      },
    ] satisfies ClassSession[],
  },

  instructorsSection: {
    eyebrow: "Acharya Lineage",
    heading: "Teachers who practice alongside you.",
    intro:
      "Every Prana Vihara acharya has trained for over a decade in Mysore, Lonavala, Chennai, or Rishikesh traditions—bringing patient, injury-literate guidance to modern urban bodies.",
    instructors: [
      {
        id: "ananya",
        initials: "AR",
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
        sanctuaryImage: "/images/hero-shala.jpg",
        sanctuaryImageAlt: "Courtyard shala hall led by Acharya Ananya Rao",
      },
      {
        id: "kabir",
        initials: "KM",
        name: "Kabir Menon",
        honorific: "Pranayama & Dhyana Teacher",
        role: "Breathwork & Meditation Lead",
        lineage: "Kaivalyadhama Lonavala · Vipassana Mentor",
        experienceYears: 11,
        teachingHours: "4,400+ hrs",
        languages: ["English", "Malayalam", "Hindi"],
        specialties: ["Nadi Shodhana", "Breath Retention (Kumbhaka)", "Seated Meditation"],
        bio: "Formerly an acoustic engineer, Kabir spent five years at Kaivalyadhama Institute researching pranayama physiology. His sessions bridge classical yogic texts with clear, practical stress recovery.",
        quote: "When the exhale lengthens gently, the anxious mind loses its urgency.",
        sanctuaryImage: "/images/pranayama-hall.jpg",
        sanctuaryImageAlt: "Indigo meditation alcove led by Acharya Kabir Menon",
      },
      {
        id: "meera",
        initials: "MI",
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
        sanctuaryImage: "/images/sanctuary-courtyard.jpg",
        sanctuaryImageAlt: "Limestone sanctuary archways for therapeutic restorative classes",
      },
      {
        id: "dev",
        initials: "DK",
        name: "Dev Kulkarni",
        honorific: "Nada Yoga & Sound Therapist",
        role: "Sound Bath & Retreat Facilitator",
        lineage: "Rishikesh Nada Vidya & Classical Dhrupad Study",
        experienceYears: 9,
        teachingHours: "3,600+ hrs",
        languages: ["English", "Marathi", "Hindi"],
        specialties: ["Bronze Bowl Sound Bath", "Yoga Nidra", "Kirtan & Mantra"],
        bio: "Dev works with hand-forged Kansa bronze singing bowls alongside deep Yoga Nidra scripts to help urban practitioners experience profound acoustic stillness.",
        quote: "Sound gives the wandering intellect a single temple bell to rest inside.",
        sanctuaryImage: "/images/sound-ritual.jpg",
        sanctuaryImageAlt: "Hand-hammered bronze bowl used in Dev Kulkarni's sound baths",
      },
    ] satisfies InstructorProfile[],
  },

  processSection: {
    eyebrow: "How It Works",
    heading: "From your first breath check-in to daily rhythm.",
    intro:
      "You do not need prior flexibility or fancy gear. Here is how new members settle into the courtyard during their first month.",
    steps: [
      {
        number: "01",
        title: "Breath Assessment",
        subtitle: "First 15-minute mat check-in",
        description:
          "Arrive 15 minutes early for your ₹499 trial class. An acharya listens to your posture history, sleep cadence, and any knee or lower-back sensitivities.",
      },
      {
        number: "02",
        title: "Lineage Matching",
        subtitle: "Pair with your ideal rhythm",
        description:
          "We recommend whether Mysore Ashtanga, Iyengar-inspired prop Hatha, evening Pranayama, or Restorative Yin matches your energy and weekly schedule.",
      },
      {
        number: "03",
        title: "Guided Sadhana",
        subtitle: "Consistent 14-mat batches",
        description:
          "Settle into small morning or twilight batches on handloom Mysore cotton dhurries, followed by warm tulsi-ginger chai in the courtyard.",
      },
      {
        number: "04",
        title: "Seasonal Retreats",
        subtitle: "Deepen in Coorg, Rishikesh or Gokarna",
        description:
          "Every quarter, take your practice beyond city walls with 4-to-6 day residential immersions led by the same teachers you trust in Bengaluru.",
      },
    ] satisfies ProcessStep[],
  },

  gallerySection: {
    eyebrow: "Inside the Shala",
    heading: "Light, lime plaster, bronze & quiet courtyards.",
    intro:
      "Explore our Indiranagar practice rooms and seasonal retreat sanctuaries. Click any photograph to inspect full-screen with keyboard navigation.",
    photos: [
      {
        id: "g1",
        src: "/images/hero-shala.jpg",
        alt: "Sunlit open-air Indian yoga shala with terracotta arches, bougainvillea flowers, and cotton mats",
        title: "The Main Courtyard Shala",
        category: "Indiranagar · Morning Light",
        caption:
          "Handwoven indigo and saffron Mysore cotton mats arranged beneath terracotta arches and carved teakwood jali screens.",
      },
      {
        id: "g2",
        src: "/images/pranayama-hall.jpg",
        alt: "Pranayama meditation alcove with indigo bolsters, bronze singing bowl, lit diya, and saffron cloth",
        title: "Indigo Pranayama Alcove",
        category: "Breath & Dhyana",
        caption:
          "Our quiet morning breathwork room featuring organic kapok bolsters, brass oil lamps, and earthen terracotta tiles.",
      },
      {
        id: "g3",
        src: "/images/sound-ritual.jpg",
        alt: "Hand-hammered bronze singing bowl with wooden mallet and smooth basalt stones on linen",
        title: "Himalayan Kansa Sound Bowls",
        category: "Nada Yoga",
        caption:
          "Hand-forged bronze bowls and warm river stones prepared for Tuesday and Sunday evening Yoga Nidra immersions.",
      },
      {
        id: "g4",
        src: "/images/sanctuary-courtyard.jpg",
        alt: "Travertine limestone arches opening into a sun-dappled garden courtyard with lotus water bowl",
        title: "Sanctuary Verandah & Lotus Bowl",
        category: "Architecture",
        caption:
          "Cool lime-plaster arches and copper uruli bowls welcome students transitioning from 100 Feet Road traffic into stillness.",
      },
      {
        id: "g5",
        src: "/images/botanical-ritual.jpg",
        alt: "Amber apothecary bottles, hammered copper mortar, sandalwood sticks, and fresh vetiver on stone",
        title: "Ayurvedic Herbal Infusions",
        category: "Ritual & Care",
        caption:
          "Post-sadhana tulsi, vetiver, and sandalwood botanicals prepared fresh each morning for studio guests and retreat meals.",
      },
      {
        id: "g6",
        src: "/images/abhyanga-restorative.jpg",
        alt: "Forest-facing restorative pavilion with linen daybed, steaming copper bowl, herbal potli bundles, and candles",
        title: "Coorg & Restorative Sanctuary",
        category: "Retreats & Yin",
        caption:
          "Candlelit herbal recovery spaces featured across our seasonal Coorg estate and evening restorative immersion workshops.",
      },
    ] satisfies GalleryPhoto[],
  },

  testimonialsSection: {
    eyebrow: "Sangha & Breath Pause",
    heading: "Voices from our Indiranagar mats.",
    intro:
      "Over 1,400 Bengaluru residents have stepped through our courtyard archway since 2018. Read their stories or pause for a 60-second pranayama cycle.",
    breathPresets: [
      {
        id: "sama-vritti",
        name: "Sama Vritti",
        sanskrit: "Equal Box Calm",
        inhaleSec: 4,
        holdSec: 4,
        exhaleSec: 4,
        benefit: "Balances focus before morning work or meetings",
      },
      {
        id: "sandhya-unwind",
        name: "Chandra Bhedana",
        sanskrit: "Lunar Cooling Breath",
        inhaleSec: 4,
        holdSec: 2,
        exhaleSec: 8,
        benefit: "Activates parasympathetic calm & prepares for deep sleep",
      },
      {
        id: "prana-lift",
        name: "Prana Lift",
        sanskrit: "Afternoon Clarity",
        inhaleSec: 5,
        holdSec: 3,
        exhaleSec: 6,
        benefit: "Clears midday screen fatigue without extra caffeine",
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
      },
      {
        id: "t2",
        name: "Arvind Subramanian",
        city: "Domlur · Paediatric Surgeon",
        practiceTag: "Pranayama & Dhyana",
        monthsPracticing: "2 years",
        quote:
          "Kabir's Nadi Shodhana sessions gave me a practical anchor after 12-hour hospital shifts. My resting heart rate dropped and I finally sleep through the night without waking at 3 AM.",
      },
      {
        id: "t3",
        name: "Nandini Hegde",
        city: "Ulsoor · Classical Vocalist",
        practiceTag: "Nada Sound Bath",
        monthsPracticing: "11 months",
        quote:
          "The bronze singing bowls on Tuesday evenings resonate through the wooden ceiling like a temple sanctum. I walk back to Ulsoor feeling utterly weightless.",
      },
      {
        id: "t4",
        name: "Rohan & Kavya Nair",
        city: "Koramangala · Architects",
        practiceTag: "Coorg Retreat",
        monthsPracticing: "Retreat Guests",
        quote:
          "Four days in Coorg with zero phone notifications, warm Kodava food, and dawn pranayama in the mist felt worth a whole month of vacation.",
      },
    ] satisfies TestimonialItem[],
  },

  pricingSection: {
    eyebrow: "Memberships & Retreats",
    heading: "Transparent INR passes and seasonal immersions.",
    intro:
      "Begin with a single sunlit courtyard trial or immerse yourself in an upcoming small-group retreat across Karnataka and the Himalayas.",
    studioPasses: [
      {
        id: "trial",
        name: "First Courtyard Trial",
        priceInr: 499,
        validity: "Single 75-min session",
        description: "Experience any morning Hatha, Pranayama, or evening Sound Bath batch.",
        features: [
          "15-minute posture & breath check-in",
          "Handloom cotton mat & props included",
          "Post-class tulsi-ginger chai in the garden",
        ],
      },
      {
        id: "unlimited",
        name: "Unlimited Sadhana Pass",
        priceInr: 5400,
        validity: "30 days unlimited",
        badge: "Most Popular",
        featured: true,
        description: "Full access to morning Mysore, Hatha, Pranayama, and Sunday Sound Baths.",
        features: [
          "Unlimited weekday & weekend batches",
          "Includes Tuesday & Sunday Yoga Nidra",
          "10-day travel pause privilege via WhatsApp",
        ],
      },
      {
        id: "monthly-8",
        name: "8-Class Rhythm Pack",
        priceInr: 3600,
        validity: "Valid 45 days",
        description: "Flexible twice-a-week rhythm across any morning or Sandhya evening batch.",
        features: [
          "₹450 effective rate per class",
          "Mix Mysore, Yin & Breathwork freely",
          "Personal home-practice sequence guide",
        ],
      },
    ] satisfies StudioPass[],
    retreats: [
      {
        id: "coorg-monsoon",
        title: "Coorg Mist & Silence Immersion",
        location: "Madikeri Coffee Estate, Kodagu",
        dates: "15 – 18 Jan 2027 (4 Days / 3 Nights)",
        duration: "4 Days · 3 Nights",
        priceTwinInr: 24500,
        priceSingleInr: 31500,
        seatsLeft: 5,
        image: "/images/abhyanga-restorative.jpg",
        imageAlt: "Coorg misty forest estate pavilion with linen daybed and copper bowl",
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
          "Guided rainforest trail & herbal steam recovery",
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
        image: "/images/botanical-ritual.jpg",
        imageAlt: "Ayurvedic apothecary bottles, copper mortar, and sandalwood ritual preparation",
        summary:
          "Six transformative days beside the emerald Ganga. Deepen kumbhaka pranayama, study Patanjali's Yoga Sutras, and join dusk river aarti & Himalayan trail walks.",
        dailyFlow: [
          "06:00 AM — Shatkarma, Pranayama & Sunrise Ghat Meditation",
          "10:30 AM — Yoga Sutras & breath anatomy study circle",
          "04:30 PM — Classical Hatha alignment & evening river walk",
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
        image: "/images/sanctuary-courtyard.jpg",
        imageAlt: "Sunlit travertine stone archway opening to coastal greenery and quiet courtyard",
        summary:
          "Practice beneath coconut palms high above the Arabian Sea. Dynamic morning Ashtanga Primary Series explorations balanced by salty ocean swims and sunset yoga nidra.",
        dailyFlow: [
          "06:30 AM — Sea-breeze Mysore & Surya Namaskar clinic",
          "10:00 AM — Coastal millet breakfast & headland swim",
          "05:00 PM — Hip-opening Yin & sunset coastal meditation",
          "07:45 PM — Starlight bonfire acoustic chanting",
        ],
        inclusions: [
          "4 nights boutique laterite eco-cottages",
          "Coastal Karnataka wholesome meals",
          "2 posture & vinyasa transition workshops",
          "Guided coastal cliff trek across 4 beaches",
        ],
      },
    ] satisfies RetreatPackage[],
  },

  faqSection: {
    eyebrow: "Before Your First Mat",
    heading: "Questions newcomers ask most.",
    intro:
      "Clear answers on beginner mobility, cotton dhurrie mats, Mysore-style pacing, and seasonal retreats.",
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
          "No. We provide freshly washed Mysore handloom cotton dhurries over cork base mats, organic kapok bolsters, wooden blocks, straps, and sandalwood eye pillows at no extra charge.",
      },
      {
        id: "faq-3",
        question: "How does Mysore-style Ashtanga work for beginners?",
        answer:
          "Unlike a fast-paced group fitness class, Mysore style means each student moves at the pace of their own breath while Ananya walks the room giving 1-on-1 adjustments and gradually teaching the sequence posture by posture.",
      },
      {
        id: "faq-4",
        question: "Are retreats suitable for solo travellers?",
        answer:
          "Yes—roughly 70% of our Coorg, Rishikesh, and Gokarna retreat guests arrive solo. You can choose a private cottage or be thoughtfully paired in a twin-share room.",
      },
      {
        id: "faq-5",
        question: "What is your pause policy if I travel for work?",
        answer:
          "Unlimited Sadhana Passes (30 days) can be paused once for up to 10 days on WhatsApp notice before your travel dates, and 8-Class Rhythm packs carry a generous 45-day validity.",
      },
    ] satisfies FaqItem[],
  },

  bookingSection: {
    eyebrow: "Visit the Courtyard",
    heading: "Step onto a mat this week.",
    intro:
      "Submit your preferred session, pass, or retreat below to generate an instant Sadhana Pass reference and confirm on WhatsApp with our Indiranagar desk.",
    whatsappButtonLabel: "Chat on WhatsApp",
  },

  footer: {
    mantra: "स्थिरसुखमासनम् · Steadiness and ease in every posture.",
    copyright: "© 2026 Prana Vihara Shala, Indiranagar. All rights reserved.",
    quickNote: "All copy, schedules, retreats, INR tariffs & colours are editable in site.config.ts.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
