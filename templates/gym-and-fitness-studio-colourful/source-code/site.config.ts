export interface ThemePalette {
  canvas: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  accentHover: string;
  accentInk: string;
}

export interface TrustMetric {
  value: string;
  label: string;
}

export interface DisciplineItem {
  id: string;
  code: string;
  name: string;
  shortTag: string;
  durationMins: number;
  kcalRange: string;
  summary: string;
  equipment: string[];
  image: string;
  imageAlt: string;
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

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialtyTag: string;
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

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  program: string;
  result: string;
  quote: string;
}

export interface PricingTier {
  id: string;
  code: string;
  name: string;
  tagline: string;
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
  headline: string;
  advice: string;
  recommendedDisciplines: string[];
  targetSplit: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: "PaceLab Athletic",
    shortMark: "PL",
    city: "Indiranagar · Bengaluru",
    tagline: "Barbells, Sprint Turf & Precision Conditioning.",
    foundedYear: "2021",
    openStatusText: "Open Daily · 05:30 – 22:00 IST",
  },
  theme: {
    defaultMode: "light" as "light" | "dark",
    light: {
      canvas: "#FAF8F4",
      surface: "#F1EDE4",
      card: "#FFFFFF",
      ink: "#141619",
      muted: "#525860",
      border: "#E0DAD0",
      accent: "#E04622",
      accentHover: "#C73A18",
      accentInk: "#FFFFFF",
    } satisfies ThemePalette,
    dark: {
      canvas: "#0D0F14",
      surface: "#141720",
      card: "#1A1E29",
      ink: "#F7F5F0",
      muted: "#9CA3AF",
      border: "#262B38",
      accent: "#FF6B42",
      accentHover: "#FF8460",
      accentInk: "#0D0F14",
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
      { label: "Location", href: "#location" },
    ],
    primaryCta: "Book ₹499 Trial",
  },
  hero: {
    headlineLine1: "TRAIN LOUD.",
    headlineLine2: "MOVE WITH",
    headlineAccent: "PURPOSE.",
    subcopy:
      "Twelve calibrated lifting platforms, a 28-metre indoor sprint lane, and small-group coaching capped at 14 athletes per floor session in Indiranagar.",
    primaryCtaLabel: "Claim 3-Day Trial — ₹499",
    secondaryCtaLabel: "Explore Timetable",
    heroImage: "/images/hero-studio.jpg",
    heroImageAlt:
      "Sunlit concrete athletic studio with a vermilion indoor sprint track and calibrated Olympic barbell racks",
  },
  trustMetrics: [
    { value: "14 Max", label: "Athletes Per Floor Session" },
    { value: "12 Racks", label: "Calibrated Olympic Platforms" },
    { value: "28 Metres", label: "Indoor Sprint & Sled Lane" },
    { value: "4.9 / 5", label: "Member Rating Across 600+ Reviews" },
    { value: "NSCA · K11 · IBA", label: "Accredited Coaching Team" },
  ] satisfies TrustMetric[],
  disciplines: {
    sectionLabel: "01 · Training Systems",
    heading: "Four training systems under one sunlit roof.",
    subheading:
      "Every week is periodised across heavy barbell mechanics, anaerobic sprint intervals, technical pad work, and restorative joint range.",
    items: [
      {
        id: "strength",
        code: "System 01",
        name: "Strength Lab",
        shortTag: "Barbell & Power",
        durationMins: 60,
        kcalRange: "420–540 kcal",
        summary:
          "Progressive squat, deadlift, and Olympic clean cycles programmed in 6-week blocks with live coach cueing and velocity targets.",
        equipment: ["Calibrated plates", "12 half-racks", "Trap & Swiss bars"],
        image: "/images/hero-studio.jpg",
        imageAlt: "Olympic barbell platforms and vermilion sprint lane inside PaceLab Strength Lab",
      },
      {
        id: "metcon",
        code: "System 02",
        name: "Metcon Track",
        shortTag: "Turf & Engine",
        durationMins: 45,
        kcalRange: "580–720 kcal",
        summary:
          "Sled pushes, SkiErg intervals, battle ropes, and shuttle sprints calibrated to your heart-rate threshold.",
        equipment: ["28m sprint turf", "Concept2 SkiErgs", "Competition sleds"],
        image: "/images/studio-zone.jpg",
        imageAlt: "Indoor sprint turf with battle ropes, birch plyometric boxes, and cast-iron kettlebells",
      },
      {
        id: "combat",
        code: "System 03",
        name: "Combat & Box",
        shortTag: "Pads & Footwork",
        durationMins: 50,
        kcalRange: "550–690 kcal",
        summary:
          "Technical heavy-bag combinations, defensive slips, and rotational core conditioning with zero sparring impact.",
        equipment: ["Aqua-core bags", "Focus mitts & Thai pads", "Speed ropes"],
        image: "/images/trainer-meera.jpg",
        imageAlt: "Combat conditioning session led by Coach Meera Nair with hand wraps",
      },
      {
        id: "mobility",
        code: "System 04",
        name: "Flow & Mobility",
        shortTag: "Kettlebell & Range",
        durationMins: 50,
        kcalRange: "310–410 kcal",
        summary:
          "End-range hip, thoracic, and shoulder mobility blended with Turkish get-ups and tempo kettlebell complexes.",
        equipment: ["Cast-iron bells", "Gymnastic rings", "Slant boards"],
        image: "/images/trainer-kabir.jpg",
        imageAlt: "Kettlebell and joint mobility flow coached by Kabir Deshmukh",
      },
    ] satisfies DisciplineItem[],
  },
  timetable: {
    sectionLabel: "02 · Live Floor Schedule",
    heading: "Weekly Class Timetable",
    subheading:
      "Filter by day or training system below. Reserve your bay directly via WhatsApp with zero front-desk queue.",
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
      { id: "th3", day: "THU", time: "06:30 PM", title: "Indiranagar Relay Metcon", disciplineId: "metcon", coach: "Meera Nair", zone: "Turf Bay B", intensity: 5, spotsLeft: 2, totalSpots: 14 },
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
  process: {
    sectionLabel: "03 · Onboarding Architecture",
    heading: "How your first four weeks unfold.",
    subheading:
      "Zero guesswork or aimless circuit hopping. Every member starts with a baseline screen and trains inside structured 6-week blocks.",
    steps: [
      {
        number: "01",
        title: "Movement Screen",
        duration: "Day 1 · 30 mins",
        description:
          "Overhead squat, hip-hinge symmetry, shoulder range, and a baseline InBody scan so we spot mobility bottlenecks before adding load.",
      },
      {
        number: "02",
        title: "Program Pairing",
        duration: "Day 2",
        description:
          "Your coach maps your weekly split across Strength Lab, Metcon Track, Combat, or Flow based on your training age, BMI zone, and work schedule.",
      },
      {
        number: "03",
        title: "Coach Check-ins",
        duration: "Weeks 1 – 4",
        description:
          "Every group class stays capped at 14 athletes. Coaches track bar speed, adjust kettlebell weights, and cue breathing in real time.",
      },
      {
        number: "04",
        title: "Recovery & Benchmark",
        duration: "Every 30 Days",
        description:
          "Monthly InBody body-composition review, PR re-testing, and structured deload weeks so strength climbs without nagging joint fatigue.",
      },
    ] satisfies ProcessStep[],
  },
  coaches: {
    sectionLabel: "04 · Coaching Roster & Studio Gallery",
    heading: "Led by credentialed coaches, never floor-watchers.",
    subheading:
      "Every trainer carries nationally or internationally accredited strength, combat, or mobility credentials—and stays hands-on with form cues.",
    roster: [
      {
        id: "aarav",
        name: "Aarav Kulkarni",
        role: "Head of Strength & Olympic Lifting",
        specialtyTag: "Barbell Mechanics · Periodisation",
        image: "/images/trainer-aarav.jpg",
        imageAlt: "Coach Aarav Kulkarni with chalked hands inside the studio",
        experienceYears: 9,
        certifications: ["NSCA-CSCS", "K11 Master Trainer", "IIS Weightlifting L2"],
        languages: ["English", "Hindi", "Kannada"],
        signatureStatLabel: "Coaching Hours",
        signatureStatValue: "6,400+ hrs",
        bio: "Former national sub-junior powerlifting medallist who builds structured 6-week barbell blocks for desk-bound engineers and competitive runners alike.",
        featured: true,
      },
      {
        id: "meera",
        name: "Meera Nair",
        role: "Combat & Metcon Lead",
        specialtyTag: "Boxing Footwork · Anaerobic Engine",
        image: "/images/trainer-meera.jpg",
        imageAlt: "Coach Meera Nair wearing boxing hand wraps on the conditioning floor",
        experienceYears: 7,
        certifications: ["IBA Star-1 Coach", "CrossFit L2", "Precision Nutrition L1"],
        languages: ["English", "Malayalam", "Hindi"],
        signatureStatLabel: "Pad Sessions",
        signatureStatValue: "4,100+ rds",
        bio: "Ex-collegiate featherweight boxer who blends rhythmic mitt work with scalable turf intervals so first-timers feel sharp from week one.",
        featured: false,
      },
      {
        id: "kabir",
        name: "Kabir Deshmukh",
        role: "Kettlebell & Mobility Specialist",
        specialtyTag: "Joint Range · Longevity Strength",
        image: "/images/trainer-kabir.jpg",
        imageAlt: "Coach Kabir Deshmukh in the mobility and kettlebell loft",
        experienceYears: 8,
        certifications: ["SFG Level I", "FRCms Mobility", "K11 Special Populations"],
        languages: ["English", "Marathi", "Hindi"],
        signatureStatLabel: "Pain-Free Lifts",
        signatureStatValue: "320+ clients",
        bio: "Rebuilds stiff hips, cranky knees, and rounded thoracic spines using measurable joint-range drills and crisp hardstyle kettlebell work.",
        featured: false,
      },
    ] satisfies TrainerProfile[],
    galleryHeading: "Inside 100 Feet Road",
    gallerySubheading:
      "Natural light, acoustic rubber flooring, calibrated steel, and dedicated conditioning zones. Select any frame to inspect full-screen.",
    gallery: [
      {
        id: "gal-1",
        src: "/images/hero-studio.jpg",
        alt: "Main sunlit Olympic lifting floor and vermilion sprint lane",
        title: "Rack Bay A & Vermilion Track",
        caption: "Twelve half-racks paired with our signature 28-metre indoor sprint lane.",
      },
      {
        id: "gal-2",
        src: "/images/studio-zone.jpg",
        alt: "Indoor turf conditioning bay with battle ropes, plyo boxes, and kettlebells",
        title: "Turf Bay B Conditioning Rig",
        caption: "Competition sleds, Concept2 SkiErgs, birch plyo boxes, and cast-iron bells.",
      },
      {
        id: "gal-3",
        src: "/images/trainer-aarav.jpg",
        alt: "Strength Head Coach Aarav Kulkarni preparing for barbell coaching",
        title: "Technical Barbell Coaching",
        caption: "Chalked grip checks and real-time bar-path feedback during Strength Lab.",
      },
      {
        id: "gal-4",
        src: "/images/trainer-meera.jpg",
        alt: "Coach Meera Nair ready for heavy-bag and focus-mitt rounds",
        title: "Ring Zone C Combat Conditioning",
        caption: "Footwork drills and aqua-core heavy bags without sparring impact.",
      },
      {
        id: "gal-5",
        src: "/images/trainer-kabir.jpg",
        alt: "Coach Kabir Deshmukh in the kettlebell and mobility studio",
        title: "Studio Loft Mobility Lab",
        caption: "Hardstyle kettlebell complexes and restorative end-range joint training.",
      },
    ] satisfies GalleryImage[],
  },
  testimonials: {
    sectionLabel: "05 · Member Stories",
    heading: "Consistent lifts, measurable results.",
    subheading:
      "Real routines built around Bengaluru workdays—morning commuters, founders, and runners training without burnout.",
    items: [
      {
        id: "t1",
        name: "Vikramaditya Rao",
        role: "Staff Product Engineer · Indiranagar",
        program: "Strength Lab + Mobility",
        result: "Deadlift 80 kg → 145 kg in 7 months",
        quote:
          "After years of skipping workouts at crowded commercial gyms, having a dedicated rack and a coach who actually checks my hinge mechanics changed everything. My lower-back desk stiffness vanished inside six weeks.",
      },
      {
        id: "t2",
        name: "Ananya Krishnan",
        role: "Architectural Designer · Domlur",
        program: "Combat & Box + Metcon Track",
        result: "Sub-24 min 5K + zero knee flare-ups",
        quote:
          "Meera's morning boxing sessions are the sharpest hour of my day. Fourteen people max means nobody is fighting for turf space, and the coaching cues scale seamlessly whether you're fresh or fatigued.",
      },
      {
        id: "t3",
        name: "Siddharth & Rhea Menon",
        role: "Duo Pass Members · HAL 2nd Stage",
        program: "All-Access Unlimited",
        result: "92% attendance over 10 months",
        quote:
          "Booking bays on WhatsApp takes ten seconds, the showers are spotless before office hours, and the monthly InBody check-ins keep us honest without obsessive calorie counting.",
      },
      {
        id: "t4",
        name: "Devika Deshpande",
        role: "Founder & Marathoner · Koramangala",
        program: "Flow & Mobility + Strength Lab",
        result: "+14° hip flexion & stronger finish splits",
        quote:
          "Kabir rebuilt my ankle and hip stability during marathon prep. It feels like a performance lab with warm human coaches rather than an intimidating lifting cave.",
      },
    ] satisfies TestimonialItem[],
  },
  pricing: {
    sectionLabel: "06 · Memberships in INR",
    heading: "Transparent INR Membership Tiers",
    subheading:
      "All memberships include locker showers, towel service, filtered mineral water, and one monthly InBody + movement check-in. 18% GST included in displayed totals.",
    studentDuoNote:
      "Student & Duo Pass: 15% off Quarterly and Annual plans with valid ID or partner sign-up.",
    tiers: [
      {
        id: "open-track",
        code: "Pass 01",
        name: "Open Floor + 8 Classes",
        tagline: "Ideal for hybrid lifters & weekend athletes.",
        monthlyInr: 3499,
        quarterlyInr: 9499,
        annualInr: 33999,
        perks: [
          "Full access to Rack Bay A & Sprint Turf during open hours",
          "8 coach-led group sessions per 30 days",
          "Baseline movement screen on day one",
          "Freeze membership up to 14 days per year",
        ],
        ctaLabel: "Join Open Floor",
      },
      {
        id: "all-access",
        code: "Pass 02",
        name: "All-Access Unlimited",
        tagline: "Our flagship unlimited group & open-gym membership.",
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
        code: "Pass 03",
        name: "Athlete Lab + 1-on-1",
        tagline: "Dedicated personal programming & weekly coach hours.",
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
    sectionLabel: "07 · Diagnostic Calculator",
    heading: "BMI & Training Zone Calculator",
    subheading:
      "Get an instant Body Mass Index readout, healthy weight bracket in kg, and a PaceLab training split recommendation—then review it with a coach.",
    disclaimer:
      "Note: BMI does not distinguish lean skeletal muscle from body fat. Strength athletes may read higher on BMI while holding optimal body composition—use this as a starting signpost alongside our InBody scan.",
    recommendations: [
      {
        category: "Underweight",
        minBmi: 0,
        maxBmi: 18.49,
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
        headline: "Guided Foundation & Steady Engine",
        advice:
          "Start with low-impact mobility, sled walks, and coach-supervised basic lifts 3–4 days a week so joints adapt smoothly while aerobic stamina climbs.",
        recommendedDisciplines: ["Flow & Mobility", "Strength Lab"],
        targetSplit: "2× Mobility · 2× Guided Strength",
      },
    ] satisfies BmiRecommendation[],
  },
  faq: {
    sectionLabel: "08 · Common Questions",
    heading: "Frequently Asked Questions",
    subheading:
      "Clear policies on trial passes, membership freezes, beginner readiness, and floor etiquette.",
    items: [
      {
        id: "faq-1",
        question: "What does the ₹499 3-Day Trial Pass include?",
        answer:
          "Your ₹499 trial pass unlocks three consecutive days of floor access, up to 3 coach-led group classes across any discipline, and a 20-minute baseline movement + InBody check-in. If you sign up for a Quarterly or Annual membership within 7 days, the ₹499 is adjusted against your plan.",
      },
      {
        id: "faq-2",
        question: "I haven't lifted barbells before. Can I join Strength Lab?",
        answer:
          "Yes. Every new member begins with a baseline movement screen, and our Monday/Wednesday/Saturday Foundations sessions cap at 12–14 athletes so coaches teach squat, hinge, press, and bracing mechanics step by step using appropriate starting loads.",
      },
      {
        id: "faq-3",
        question: "How does the membership freeze policy work when I travel?",
        answer:
          "Open Floor plans include up to 14 freeze days per year, while Quarterly and Annual All-Access memberships include up to 30 freeze days per year in blocks of 7+ days—just ping our studio WhatsApp desk at least 24 hours before you travel.",
      },
      {
        id: "faq-4",
        question: "Are showers, towels, and lockers included?",
        answer:
          "Yes. Both changing rooms feature rainfall hot showers, fresh bath and workout towels, hair dryers, filtered mineral water stations, and digital day lockers at no extra charge.",
      },
      {
        id: "faq-5",
        question: "How far in advance do I need to reserve a class bay?",
        answer:
          "All-Access members can reserve bays up to 7 days ahead via WhatsApp, and Open Floor members up to 48 hours ahead. Free cancellation closes 3 hours prior to session start so waitlisted athletes can step in.",
      },
      {
        id: "faq-6",
        question: "Do you offer parking for cars and two-wheelers on 100 Feet Road?",
        answer:
          "Dedicated basement two-wheeler bays and valet-assisted car parking are available right beneath the courtyard building, and Indiranagar Metro Station is a 3-minute walk away.",
      },
    ] satisfies FaqItem[],
  },
  contact: {
    sectionLabel: "09 · Studio Location & Trial Pass",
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
    note: "Editable single-config athletic studio template (site.config.ts).",
    socials: [
      { label: "Instagram", handle: "@pacelab.athletic", href: "https://instagram.com" },
      { label: "YouTube", handle: "PaceLab Training Notes", href: "https://youtube.com" },
      { label: "Strava Club", handle: "PaceLab Indiranagar", href: "https://strava.com" },
    ],
  },
};
