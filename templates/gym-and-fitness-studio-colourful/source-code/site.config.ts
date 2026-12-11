export type AccentKey = "vermilion" | "volt" | "cobalt" | "violet" | "amber";

export interface ThemePalette {
  canvas: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  border: string;
  vermilion: string;
  volt: string;
  voltInk: string;
  cobalt: string;
  violet: string;
  amber: string;
}

export interface DisciplineItem {
  id: string;
  code: string;
  name: string;
  shortTag: string;
  accent: AccentKey;
  durationMins: number;
  kcalRange: string;
  summary: string;
  equipment: string[];
}

export interface ClassSlot {
  id: string;
  day: "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";
  time: string;
  title: string;
  disciplineId: string;
  coach: string;
  zone: string;
  intensity: 1 | 2 | 3 | 4 | 5;
  spotsLeft: number;
  totalSpots: number;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialtyTag: string;
  accent: AccentKey;
  image: string;
  imageAlt: string;
  experienceYears: number;
  certifications: string[];
  languages: string[];
  signatureStatLabel: string;
  signatureStatValue: string;
  bio: string;
  featured: boolean;
}

export interface PricingTier {
  id: string;
  code: string;
  name: string;
  tagline: string;
  accent: AccentKey;
  popular?: boolean;
  monthlyInr: number;
  quarterlyInr: number;
  annualInr: number;
  perks: string[];
  ctaLabel: string;
}

export interface BmiRecommendation {
  category: "Underweight" | "Optimal Athletic" | "Overweight" | "High-Load Recomp";
  minBmi: number;
  maxBmi: number;
  accent: AccentKey;
  headline: string;
  advice: string;
  recommendedDisciplines: string[];
  targetSplit: string;
}

export const siteConfig = {
  brand: {
    name: "PaceLab Athletic",
    shortMark: "PL",
    city: "Indiranagar · Bengaluru",
    tagline: "Barbells, Sprint Turf & Precision Conditioning.",
    foundedYear: "2021",
    openStatusText: "FLOOR OPEN · 05:30 – 22:00 IST",
  },
  theme: {
    defaultMode: "light" as "light" | "dark",
    light: {
      canvas: "#FAF8F4",
      surface: "#F1EDE4",
      card: "#FFFFFF",
      ink: "#141619",
      muted: "#4E545C",
      border: "#DCD6C8",
      vermilion: "#FF4D1C",
      volt: "#A3E635",
      voltInk: "#141619",
      cobalt: "#2563EB",
      violet: "#7C3AED",
      amber: "#F59E0B",
    } satisfies ThemePalette,
    dark: {
      canvas: "#0D0F14",
      surface: "#151821",
      card: "#1C202B",
      ink: "#F7F5F0",
      muted: "#9CA3AF",
      border: "#2B3140",
      vermilion: "#FF6B42",
      volt: "#B4F73E",
      voltInk: "#0D0F14",
      cobalt: "#60A5FA",
      violet: "#A78BFA",
      amber: "#FBBF24",
    } satisfies ThemePalette,
  },
  seo: {
    siteUrl: "https://pacelab-athletic.example.in",
    title: "PaceLab Athletic — Strength, Conditioning & Boxing Studio | Indiranagar, Bengaluru",
    description:
      "Coach-led Olympic lifting, sprint-turf Metcon, boxing, and joint mobility in Indiranagar, Bengaluru. View live class timings, coach profiles, INR memberships, and BMI training zones.",
    keywords: [
      "gym in Indiranagar Bengaluru",
      "strength and conditioning studio India",
      "HIIT sprint turf Bengaluru",
      "Olympic weightlifting gym Bangalore",
      "fitness studio membership INR",
    ],
    ogImage: "/images/hero-studio.jpg",
  },
  nav: {
    links: [
      { label: "Disciplines", href: "#disciplines" },
      { label: "Timetable", href: "#timetable" },
      { label: "Coaches", href: "#coaches" },
      { label: "Pricing", href: "#pricing" },
      { label: "BMI Zone", href: "#bmi" },
      { label: "Location", href: "#location" },
    ],
    primaryCta: "Book ₹499 Trial",
  },
  hero: {
    indexLabel: "00 / INDIRANAGAR · 100 FEET ROAD",
    headlineLine1: "TRAIN LOUD.",
    headlineLine2: "MOVE WITH",
    headlineAccent: "PURPOSE.",
    subcopy:
      "Twelve Olympic lifting platforms, a 28-metre indoor sprint lane, and small-group coaching capped at 14 athletes per floor session.",
    primaryCtaLabel: "Claim 3-Day Trial Pass — ₹499",
    secondaryCtaLabel: "Explore Today's Timetable",
    heroImage: "/images/hero-studio.jpg",
    heroImageAlt:
      "Sunlit concrete athletic studio with a vermilion indoor sprint track and calibrated Olympic barbell racks",
    telemetryCard: {
      label: "NEXT FLOOR SESSION",
      time: "06:30 PM IST",
      className: "Turf Metcon 45",
      coach: "Coach Meera Nair",
      spotsText: "4 of 14 bays open",
    },
    disciplineStrips: [
      { label: "STRENGTH LAB", accent: "vermilion" as AccentKey },
      { label: "METCON TRACK", accent: "cobalt" as AccentKey },
      { label: "COMBAT & BOX", accent: "volt" as AccentKey },
      { label: "FLOW & MOBILITY", accent: "violet" as AccentKey },
    ],
  },
  disciplines: {
    sectionIndex: "01",
    heading: "Four training systems under one sunlit roof.",
    subheading:
      "Every week is periodised across heavy barbell mechanics, anaerobic sprint intervals, technical pad work, and restorative joint range.",
    zoneImage: "/images/studio-zone.jpg",
    zoneImageAlt:
      "Cobalt-blue indoor sprint turf with battle ropes, birch plyometric boxes, and cast-iron kettlebells",
    zoneCaption: "BAY B · 28M MONSOON COBALT SPRINT TURF & CONDITIONING RIG",
    items: [
      {
        id: "strength",
        code: "SYS—01",
        name: "Strength Lab",
        shortTag: "Barbell & Power",
        accent: "vermilion",
        durationMins: 60,
        kcalRange: "420–540 kcal",
        summary:
          "Progressive squat, deadlift, and Olympic clean cycles programmed in 6-week blocks with velocity feedback.",
        equipment: ["Eleiko-spec calibrated plates", "12 half-racks", "Trap & Swiss bars"],
      },
      {
        id: "metcon",
        code: "SYS—02",
        name: "Metcon Track",
        shortTag: "Turf & Engine",
        accent: "cobalt",
        durationMins: 45,
        kcalRange: "580–720 kcal",
        summary:
          "Sled pushes, SkiErg intervals, battle ropes, and shuttle sprints calibrated to your heart-rate ceiling.",
        equipment: ["28m sprint turf", "Concept2 SkiErgs & rowers", "Competition sleds"],
      },
      {
        id: "combat",
        code: "SYS—03",
        name: "Combat & Box",
        shortTag: "Pads & Footwork",
        accent: "volt",
        durationMins: 50,
        kcalRange: "550–690 kcal",
        summary:
          "Technical heavy-bag combinations, defensive slips, and rotational core conditioning without sparring contact.",
        equipment: ["Aqua-core heavy bags", "Thai pads & focus mitts", "Speed ropes"],
      },
      {
        id: "mobility",
        code: "SYS—04",
        name: "Flow & Mobility",
        shortTag: "Kettlebell & Range",
        accent: "violet",
        durationMins: 50,
        kcalRange: "310–410 kcal",
        summary:
          "End-range hip, thoracic, and shoulder CARs blended with Turkish get-ups and tempo kettlebell complexes.",
        equipment: ["Cast-iron kettlebells", "Gymnastic rings", "Slant boards & blocks"],
      },
    ] satisfies DisciplineItem[],
  },
  timetable: {
    sectionIndex: "02",
    heading: "Weekly Class Timetable",
    subheading:
      "Tap any day or training system below. Reserve your bay directly via WhatsApp with zero front-desk queue.",
    days: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const,
    slots: [
      { id: "m1", day: "MON", time: "06:00 AM", title: "Barbell Foundations", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 4, spotsLeft: 3, totalSpots: 14 },
      { id: "m2", day: "MON", time: "07:15 AM", title: "Redline Sled & Ski", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 5, spotsLeft: 5, totalSpots: 14 },
      { id: "m3", day: "MON", time: "09:30 AM", title: "Kettlebell & Hip Flow", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 2, spotsLeft: 6, totalSpots: 12 },
      { id: "m4", day: "MON", time: "06:30 PM", title: "Turf Metcon 45", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 5, spotsLeft: 4, totalSpots: 14 },
      { id: "m5", day: "MON", time: "07:45 PM", title: "Heavy Bag Rhythm", disciplineId: "combat", coach: "Meera Nair", zone: "Ring Zone C", intensity: 4, spotsLeft: 2, totalSpots: 12 },

      { id: "tu1", day: "TUE", time: "06:00 AM", title: "Heavy Bag Rhythm", disciplineId: "combat", coach: "Meera Nair", zone: "Ring Zone C", intensity: 4, spotsLeft: 4, totalSpots: 12 },
      { id: "tu2", day: "TUE", time: "07:15 AM", title: "Upper Hypertrophy Split", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 4, spotsLeft: 5, totalSpots: 14 },
      { id: "tu3", day: "TUE", time: "06:00 PM", title: "Spine & Shoulder Reset", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 2, spotsLeft: 7, totalSpots: 12 },
      { id: "tu4", day: "TUE", time: "07:30 PM", title: "Anaerobic Engine 45", disciplineId: "metcon", coach: "Aarav Kulkarni", zone: "Turf Bay B", intensity: 5, spotsLeft: 3, totalSpots: 14 },

      { id: "w1", day: "WED", time: "06:00 AM", title: "Olympic Clean & Pulls", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 5, spotsLeft: 4, totalSpots: 12 },
      { id: "w2", day: "WED", time: "08:00 AM", title: "Turf Sprint Intervals", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 5, spotsLeft: 6, totalSpots: 14 },
      { id: "w3", day: "WED", time: "06:30 PM", title: "Southpaw Footwork & Pads", disciplineId: "combat", coach: "Meera Nair", zone: "Ring Zone C", intensity: 4, spotsLeft: 3, totalSpots: 12 },
      { id: "w4", day: "WED", time: "07:45 PM", title: "Kettlebell Armor", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 3, spotsLeft: 5, totalSpots: 12 },

      { id: "th1", day: "THU", time: "06:15 AM", title: "Posterior Chain & Hinge", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 4, spotsLeft: 4, totalSpots: 14 },
      { id: "th2", day: "THU", time: "07:30 AM", title: "Ring Calisthenics & Flow", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 3, spotsLeft: 6, totalSpots: 12 },
      { id: "th3", day: "THU", time: "06:30 PM", title: "Bombay Relay Metcon", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 5, spotsLeft: 2, totalSpots: 14 },
      { id: "th4", day: "THU", time: "07:45 PM", title: "Boxing Conditioning", disciplineId: "combat", coach: "Meera Nair", zone: "Ring Zone C", intensity: 4, spotsLeft: 5, totalSpots: 12 },

      { id: "f1", day: "FRI", time: "06:00 AM", title: "Friday Squat Club", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 5, spotsLeft: 3, totalSpots: 14 },
      { id: "f2", day: "FRI", time: "07:30 AM", title: "Turbo 45 Conditioning", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 5, spotsLeft: 4, totalSpots: 14 },
      { id: "f3", day: "FRI", time: "06:15 PM", title: "Friday Night Lights Box", disciplineId: "combat", coach: "Meera Nair", zone: "Ring Zone C", intensity: 4, spotsLeft: 2, totalSpots: 12 },
      { id: "f4", day: "FRI", time: "07:30 PM", title: "Deep Tissue & Decompress", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 1, spotsLeft: 8, totalSpots: 12 },

      { id: "sa1", day: "SAT", time: "07:00 AM", title: "Team Grind 60 (Pairs)", disciplineId: "metcon", coach: "Aarav + Meera", zone: "Full Floor", intensity: 5, spotsLeft: 4, totalSpots: 16 },
      { id: "sa2", day: "SAT", time: "08:30 AM", title: "Barbell Clinic: Snatch", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 4, spotsLeft: 5, totalSpots: 12 },
      { id: "sa3", day: "SAT", time: "10:00 AM", title: "Bag & Core Burn", disciplineId: "combat", coach: "Meera Nair", zone: "Ring Zone C", intensity: 4, spotsLeft: 6, totalSpots: 12 },
      { id: "sa4", day: "SAT", time: "11:15 AM", title: "Weekend Joint Reset", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 2, spotsLeft: 7, totalSpots: 14 },

      { id: "su1", day: "SUN", time: "08:00 AM", title: "Sunday Track & Ropes", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 4, spotsLeft: 6, totalSpots: 14 },
      { id: "su2", day: "SUN", time: "09:30 AM", title: "Slow Kettlebell & Breath", disciplineId: "mobility", coach: "Kabir Deshmukh", zone: "Studio Loft", intensity: 2, spotsLeft: 5, totalSpots: 14 },
      { id: "su3", day: "SUN", time: "11:00 AM", title: "Open Lifting Coaching", disciplineId: "strength", coach: "Aarav Kulkarni", zone: "Rack Bay A", intensity: 3, spotsLeft: 6, totalSpots: 14 },
    ] satisfies ClassSlot[],
  },
  coaches: {
    sectionIndex: "03",
    heading: "Led by credentialed coaches, never floor-watchers.",
    subheading:
      "Every trainer carries nationally or internationally accredited strength, combat, or mobility credentials—and stays hands-on with form cues.",
    roster: [
      {
        id: "aarav",
        name: "Aarav Kulkarni",
        role: "Head of Strength & Olympic Lifting",
        specialtyTag: "Barbell Mechanics · Periodisation",
        accent: "vermilion",
        image: "/images/trainer-aarav.jpg",
        imageAlt: "Coach Aarav Kulkarni with chalked hands in front of a warm vermilion backdrop",
        experienceYears: 9,
        certifications: ["NSCA-CSCS", "K11 Master Trainer", "IIS Weightlifting L2"],
        languages: ["English", "Hindi", "Kannada"],
        signatureStatLabel: "COACHING HOURS",
        signatureStatValue: "6,400+ hrs",
        bio: "Former national sub-junior powerlifting medallist who builds structured 6-week barbell blocks for desk-bound professionals and competitive runners alike.",
        featured: true,
      },
      {
        id: "meera",
        name: "Meera Nair",
        role: "Combat & Metcon Lead",
        specialtyTag: "Boxing Footwork · Anaerobic Engine",
        accent: "cobalt",
        image: "/images/trainer-meera.jpg",
        imageAlt: "Coach Meera Nair wearing lime boxing hand wraps in front of a monsoon cobalt backdrop",
        experienceYears: 7,
        certifications: ["IBA Star-1 Coach", "CrossFit L2", "Precision Nutrition L1"],
        languages: ["English", "Malayalam", "Hindi"],
        signatureStatLabel: "PAD SESSIONS",
        signatureStatValue: "4,100+ rds",
        bio: "Ex-collegiate featherweight boxer who blends rhythmic mitt work with brutal-yet-scalable turf intervals so beginners feel sharp from week one.",
        featured: false,
      },
      {
        id: "kabir",
        name: "Kabir Deshmukh",
        role: "Kettlebell & Mobility Specialist",
        specialtyTag: "Joint Range · Longevity Strength",
        accent: "violet",
        image: "/images/trainer-kabir.jpg",
        imageAlt: "Coach Kabir Deshmukh against a bright bougainvillea violet studio backdrop",
        experienceYears: 8,
        certifications: ["SFG Level I", "FRCms Mobility", "K11 Special Populations"],
        languages: ["English", "Marathi", "Hindi"],
        signatureStatLabel: "PAIN-FREE LIFTS",
        signatureStatValue: "320+ clients",
        bio: "Rebuilds stiff hips, cranky knees, and rounded thoracic spines using measurable joint-range drills and crisp hardstyle kettlebell work.",
        featured: false,
      },
    ] satisfies TrainerProfile[],
  },
  pricing: {
    sectionIndex: "04",
    heading: "Transparent INR Membership Tiers",
    subheading:
      "All memberships include locker showers, towel service, filtered mineral water, and one monthly InBody + movement check-in. GST (18%) included in displayed totals.",
    studentDuoNote: "Student & Duo Pass: 15% off Quarterly and Annual plans with valid ID or partner sign-up.",
    tiers: [
      {
        id: "open-track",
        code: "PASS 01",
        name: "Open Floor + 8 Classes",
        tagline: "Ideal for hybrid lifters & weekend athletes.",
        accent: "cobalt",
        monthlyInr: 3499,
        quarterlyInr: 9499,
        annualInr: 33999,
        perks: [
          "Full access to Rack Bay A & Sprint Turf during open hours",
          "8 coach-led group sessions per 30 days",
          "Baseline movement screen on day one",
          "Freeze membership up to 14 days/year",
        ],
        ctaLabel: "Join Open Floor",
      },
      {
        id: "all-access",
        code: "PASS 02",
        name: "All-Access Unlimited",
        tagline: "Our flagship unlimited group & open-gym membership.",
        accent: "vermilion",
        popular: true,
        monthlyInr: 4999,
        quarterlyInr: 13499,
        annualInr: 47999,
        perks: [
          "Unlimited Strength Lab, Metcon, Combat & Mobility classes",
          "Priority 7-day advance WhatsApp bay booking",
          "Monthly InBody composition & strength benchmark check",
          "2 complimentary guest passes every quarter",
        ],
        ctaLabel: "Choose All-Access",
      },
      {
        id: "athlete-lab",
        code: "PASS 03",
        name: "Athlete Lab + 1-on-1",
        tagline: "Dedicated personal programming & weekly coach hours.",
        accent: "violet",
        monthlyInr: 11999,
        quarterlyInr: 32999,
        annualInr: 118999,
        perks: [
          "Everything in All-Access Unlimited",
          "4 private 60-min 1-on-1 coaching sessions per month",
          "Custom macro & recovery targets tailored to Indian meals",
          "Dedicated locker & post-lift recovery shake bar credit",
        ],
        ctaLabel: "Apply for Athlete Lab",
      },
    ] satisfies PricingTier[],
  },
  bmi: {
    sectionIndex: "05",
    heading: "BMI & Training Zone Calculator",
    subheading:
      "Get an instant Body Mass Index readout, healthy weight bracket in kg, and a PaceLab training split recommendation—then review it with a coach.",
    disclaimer:
      "Note: BMI does not distinguish lean skeletal muscle from body fat. Heavy strength athletes may read higher on BMI while holding optimal body composition—use this as a starting signpost alongside our InBody scan.",
    recommendations: [
      {
        category: "Underweight",
        minBmi: 0,
        maxBmi: 18.49,
        accent: "cobalt",
        headline: "Lean Mass & Compound Strength Focus",
        advice:
          "Prioritise 3–4 progressive barbell sessions per week with controlled tempo reps and a modest 250–350 kcal daily surplus.",
        recommendedDisciplines: ["Strength Lab", "Flow & Mobility"],
        targetSplit: "3× Strength · 1× Mobility",
      },
      {
        category: "Optimal Athletic",
        minBmi: 18.5,
        maxBmi: 24.99,
        accent: "volt",
        headline: "Performance Recomp & Conditioning",
        advice:
          "You sit in the classic optimal range. Pair two heavy barbell days with high-output turf sprints or boxing pads to sharpen work capacity.",
        recommendedDisciplines: ["Strength Lab", "Metcon Track", "Combat & Box"],
        targetSplit: "2× Strength · 2× Metcon/Box · 1× Flow",
      },
      {
        category: "Overweight",
        minBmi: 25.0,
        maxBmi: 29.99,
        accent: "amber",
        headline: "Metabolic Output + Joint-Friendly Lift",
        advice:
          "Combine full-body kettlebell & barbell strength with low-impact SkiErg, sled pushes, and boxing conditioning to preserve muscle while leaning out.",
        recommendedDisciplines: ["Metcon Track", "Strength Lab", "Combat & Box"],
        targetSplit: "2× Strength · 3× Conditioning",
      },
      {
        category: "High-Load Recomp",
        minBmi: 30.0,
        maxBmi: 100,
        accent: "vermilion",
        headline: "Guided Foundation & Steady Engine",
        advice:
          "Start with low-impact mobility, sled walks, and coach-supervised basic lifts 3–4 days a week so joints adapt smoothly while aerobic stamina climbs.",
        recommendedDisciplines: ["Flow & Mobility", "Strength Lab"],
        targetSplit: "2× Mobility · 2× Guided Strength",
      },
    ] satisfies BmiRecommendation[],
  },
  contact: {
    sectionIndex: "06",
    heading: "Drop in on 100 Feet Road.",
    subheading:
      "Walk in for an espresso and floor tour, or lock in your ₹499 3-day trial pass below. Instant confirmation over WhatsApp.",
    whatsappNumber: "+919845011234",
    whatsappDisplay: "+91 98450 11234",
    whatsappDefaultMessage:
      "Hi PaceLab Athletic! I would like to book the 3-day trial pass (₹499) in Indiranagar.",
    email: "hello@pacelab-athletic.example.in",
    addressLine1: "42, 100 Feet Road, HAL 2nd Stage",
    addressLine2: "Indiranagar, Bengaluru, Karnataka 560038",
    landmark: "Above Blue Tokai Courtyard · 3 mins from Indiranagar Metro",
    hours: [
      { label: "Mon – Sat", value: "05:30 AM – 10:00 PM" },
      { label: "Sunday", value: "07:00 AM – 04:00 PM" },
    ],
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=100+Feet+Road+Indiranagar+Bengaluru+560038&t=&z=15&ie=UTF8&iwloc=&output=embed",
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru+560038",
  },
  footer: {
    note: "Sample studio template powered by a single editable site.config.ts file.",
    socials: [
      { label: "Instagram", handle: "@pacelab.athletic", href: "https://instagram.com" },
      { label: "YouTube", handle: "PaceLab Training Notes", href: "https://youtube.com" },
      { label: "Strava Club", handle: "PaceLab Indiranagar", href: "https://strava.com" },
    ],
  },
};
