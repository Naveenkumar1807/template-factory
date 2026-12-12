// ============================================================================
// site.config.ts — Single Source of Truth for Sankalp Study Circle
// Buyers: Edit this file and replace images in /public/images/ to customise
// every heading, course fee, batch timing, topper score, colour, and contact.
// ============================================================================

export type CourseCategory = "JEE" | "NEET" | "CBSE" | "Foundation";
export type BatchShift = "Morning" | "Afternoon" | "Weekend";

export interface ThemePalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  accentInk: string;
  highlight: string;
}

export interface TrustMetric {
  value: string;
  label: string;
}

export interface CourseItem {
  id: string;
  category: CourseCategory;
  title: string;
  eligibility: string;
  duration: string;
  mode: string;
  batchCap: number;
  feeInr: string;
  termFeeInr: string;
  feeNote: string;
  featured?: boolean;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  syllabusHighlights: string[];
  nextStart: string;
}

export interface BatchSlot {
  id: string;
  batchCode: string;
  courseId: string;
  courseTitle: string;
  category: CourseCategory;
  shift: BatchShift;
  scheduleType: "Weekday" | "Weekend";
  days: string;
  timing: string;
  facultyLead: string;
  wing: string;
  seatsRemaining: number;
}

export interface CohortMetric {
  label: string;
  value: string;
  detail: string;
}

export interface TopperRecord {
  id: string;
  initials: string;
  name: string;
  exam: string;
  score: string;
  rankOrPercentile: string;
  previousSchool: string;
  destination: string;
  subjectBreakdown: string;
  quote: string;
}

export interface YearResults {
  year: string;
  headline: string;
  ledger: CohortMetric[];
  toppers: TopperRecord[];
}

export interface GalleryPlate {
  id: string;
  src: string;
  alt: string;
  title: string;
  roomLabel: string;
  caption: string;
}

export interface PedagogyStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FacultyMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  credentials: string;
  experience: string;
  focus: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  cohort: string;
}

export interface PricingTier {
  id: string;
  courseId: string;
  trackLabel: string;
  title: string;
  subtitle: string;
  termFeeInr: string;
  termNote: string;
  annualFeeInr: string;
  annualNote: string;
  highlighted?: boolean;
  includes: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    city: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
    keywords: string[];
  };
  theme: {
    defaultMode: "light" | "dark";
    light: ThemePalette;
    dark: ThemePalette;
  };
  nav: {
    links: { label: string; href: string }[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    headline: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    studioImage: {
      src: string;
      alt: string;
    };
  };
  trustStrip: {
    items: TrustMetric[];
  };
  coursesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: { id: "All" | CourseCategory; label: string }[];
    items: CourseItem[];
  };
  timetableSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    shifts: { id: "All" | BatchShift; label: string }[];
    batches: BatchSlot[];
  };
  processSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: PedagogyStep[];
    facultyHeading: string;
    members: FacultyMember[];
  };
  resultsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    years: YearResults[];
    galleryHeading: string;
    gallerySubtitle: string;
    gallery: GalleryPlate[];
  };
  testimonialsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  pricingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    termToggleLabel: string;
    annualToggleLabel: string;
    annualBadge: string;
    scholarshipNote: string;
    tiers: PricingTier[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  demoBooking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highlights: string[];
    formLabels: {
      studentName: string;
      studentNamePlaceholder: string;
      parentPhone: string;
      parentPhonePlaceholder: string;
      courseSelect: string;
      batchSelect: string;
      modeLabel: string;
      modes: string[];
      scholarshipInterest: string;
      submitButton: string;
      whatsappDispatchButton: string;
      resetButton: string;
      successTitle: string;
      successNote: string;
    };
  };
  contact: {
    addressLine1: string;
    addressLine2: string;
    landmark: string;
    cityPin: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    officeHours: string;
    whatsapp: {
      numberE164: string; // Digits only with country code, e.g. 919845000112
      buttonLabel: string;
      defaultMessage: string;
    };
    googleMaps: {
      embedUrl: string;
      directionsUrl: string;
      title: string;
    };
  };
  footer: {
    copyright: string;
    note: string;
    columns: {
      heading: string;
      links: { label: string; href: string }[];
    }[];
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "Sankalp Study Circle",
    shortName: "Sankalp",
    tagline: "Small-cohort JEE, NEET & CBSE academic mentoring in Bengaluru.",
    city: "Indiranagar, Bengaluru",
  },
  seo: {
    title: "Sankalp Study Circle — Minimal JEE, NEET & CBSE Coaching in Bengaluru",
    description:
      "Quiet, 24-student coaching cohorts for JEE Main & Advanced, NEET UG, CBSE Class XI–XII, and Foundation VIII–X in Indiranagar, Bengaluru. Explore batch timings, topper outcomes, transparent INR tuition fees, and book a diagnostic demo class.",
    siteUrl: "https://sankalpstudy.example",
    ogImage: "/images/hero-study-desk.jpg",
    keywords: [
      "JEE coaching Bengaluru",
      "NEET tuition Indiranagar",
      "CBSE Class 12 science coaching",
      "small batch tuition centre India",
      "Foundation Olympiad classes",
    ],
  },
  theme: {
    defaultMode: "light",
    light: {
      bg: "#FAF8F4",
      surface: "#F2EFE8",
      surfaceAlt: "#EAE5DA",
      ink: "#16191D",
      muted: "#555C66",
      border: "#DDD7CB",
      accent: "#1E40AF",
      accentInk: "#FAF8F4",
      highlight: "#1E40AF",
    },
    dark: {
      bg: "#101316",
      surface: "#171B20",
      surfaceAlt: "#1E242B",
      ink: "#F1EFE9",
      muted: "#9CA3AF",
      border: "#282E36",
      accent: "#60A5FA",
      accentInk: "#0B1120",
      highlight: "#60A5FA",
    },
  },
  nav: {
    links: [
      { label: "Courses", href: "#courses" },
      { label: "Timetable", href: "#timetable" },
      { label: "Results", href: "#results" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Book Demo",
    ctaHref: "#demo-booking",
  },
  hero: {
    headline: "Quiet focus.",
    headlineAccent: "Measurable rank leaps.",
    subheadline:
      "Every classroom is capped at 24 students so no doubt goes unanswered. Structured NCERT-to-Olympiad progressions, weekly mock diagnostics, and direct senior faculty mentorship in Indiranagar.",
    primaryCta: {
      label: "Book a Free Demo Class",
      href: "#demo-booking",
    },
    secondaryCta: {
      label: "View Batch Timings",
      href: "#timetable",
    },
    studioImage: {
      src: "/images/hero-study-desk.jpg",
      alt: "Minimalist ash wood study desk with open cotton notebook, brass compass, fountain pen, and hardcover reference books in quiet morning light",
    },
  },
  trustStrip: {
    items: [
      {
        value: "24 Seats Max",
        label: "Hard cohort cap per classroom",
      },
      {
        value: "11 / 28",
        label: "JEE Main ≥ 99 Percentile (2026)",
      },
      {
        value: "9 / 21",
        label: "NEET UG ≥ 640 / 720 Score",
      },
      {
        value: "14 / 15",
        label: "CBSE Class XII ≥ 95% Aggregate",
      },
    ],
  },
  coursesSection: {
    eyebrow: "Curriculum Tracks",
    title: "Structured courses built around NCERT mastery and competitive rigour.",
    subtitle:
      "Printed module workbooks and computer-based mock series are included in every track. Filter by exam focus to compare batch caps and reserve a diagnostic demo.",
    categories: [
      { id: "All", label: "All Tracks" },
      { id: "JEE", label: "JEE & Engineering" },
      { id: "NEET", label: "NEET Medical" },
      { id: "CBSE", label: "CBSE Boards" },
      { id: "Foundation", label: "Foundation VIII–X" },
    ],
    items: [
      {
        id: "jee-integrated-2yr",
        category: "JEE",
        title: "JEE Main + Advanced Integrated",
        eligibility: "Class XI & XII Science",
        duration: "24 Months · 480 Hrs/yr",
        mode: "Offline + Recorded Archive",
        batchCap: 24,
        feeInr: "₹74,000 / yr",
        termFeeInr: "₹38,500 / term",
        feeNote: "2 instalments · Printed modules & CBT series included",
        featured: true,
        imageSrc: "/images/hero-study-desk.jpg",
        imageAlt: "Study desk prepared for JEE Physics and Calculus problem solving",
        summary:
          "First-principles Physics, physical & organic Chemistry, and Calculus workshops designed to build calm speed under JEE Advanced multi-concept pressure.",
        syllabusHighlights: [
          "Complete Class XI–XII NCERT + Irodov & Black Book problem sets",
          "Bi-weekly 3-hour NTA Computer-Based Mock Tests with error logs",
          "Dedicated Sunday Doubt & Rank-Booster Clinic (10 AM – 1 PM)",
        ],
        nextStart: "14 Apr & 05 May",
      },
      {
        id: "neet-medical-2yr",
        category: "NEET",
        title: "NEET UG Medical Precision Track",
        eligibility: "Class XI & XII PCB",
        duration: "24 Months · 460 Hrs/yr",
        mode: "Offline + OMR Labs",
        batchCap: 24,
        feeInr: "₹68,000 / yr",
        termFeeInr: "₹35,500 / term",
        feeNote: "2 instalments · Line-by-line NCERT Biology dossiers",
        featured: true,
        imageSrc: "/images/classroom-atelier.jpg",
        imageAlt: "Quiet small-cohort classroom with slate chalkboard for NEET mentoring",
        summary:
          "Line-by-line NCERT Biology retention paired with high-yield Physics numericals and Organic reaction mechanisms for 650+ score consistency.",
        syllabusHighlights: [
          "Daily 45-minute OMR speed drills (180 questions in 170 minutes)",
          "Visual diagram & assertion-reason Biology workbooks",
          "One-on-one score audit every 21 days with Academic Dean",
        ],
        nextStart: "14 Apr & 12 May",
      },
      {
        id: "cbse-pcm-xii",
        category: "CBSE",
        title: "CBSE Class XII Boards Excellence",
        eligibility: "Class XII (PCM / PCB)",
        duration: "10 Months · 260 Hrs",
        mode: "Offline Classroom",
        batchCap: 20,
        feeInr: "₹42,000 / yr",
        termFeeInr: "₹22,000 / term",
        feeNote: "Term-wise split available",
        imageSrc: "/images/classroom-atelier.jpg",
        imageAlt: "Oak desks and natural light inside the CBSE seminar wing",
        summary:
          "Step-marking mastery, derivation notebooks, and case-study writing practice aligned with the latest CBSE sample paper rubric.",
        syllabusHighlights: [
          "6 full pre-board evaluations graded with CBSE marking rubrics",
          "Practical viva & investigatory project mentoring",
        ],
        nextStart: "02 Apr",
      },
      {
        id: "foundation-viii-x",
        category: "Foundation",
        title: "Junior Olympiad & Foundation",
        eligibility: "Classes VIII, IX & X",
        duration: "10 Months · 200 Hrs",
        mode: "After-School / Weekend",
        batchCap: 18,
        feeInr: "₹34,500 / yr",
        termFeeInr: "₹18,000 / term",
        feeNote: "Includes Olympiad workbook kit",
        imageSrc: "/images/hero-study-desk.jpg",
        imageAlt: "Notebook and brass compass arranged for Olympiad geometry sessions",
        summary:
          "Early mathematical reasoning, IOQM & NSEJS orientation, and rock-solid school Science fundamentals without late-night workload.",
        syllabusHighlights: [
          "Logic puzzles, geometry proofs & experimental physics demos",
          "Zero rote overload; structured school-exam balance",
        ],
        nextStart: "21 Apr",
      },
      {
        id: "jee-neet-repeater",
        category: "JEE",
        title: "Sankhya Dropper / Ranker Cohort",
        eligibility: "Class XII Passed (JEE / NEET)",
        duration: "9 Months · Intensive",
        mode: "Morning Full-Time",
        batchCap: 20,
        feeInr: "₹79,000 / yr",
        termFeeInr: "₹41,000 / term",
        feeNote: "Includes daily supervised reading-room desk",
        imageSrc: "/images/classroom-atelier.jpg",
        imageAlt: "Silent seminar hall reserved for full-time Sankhya ranker cohorts",
        summary:
          "Focused morning classroom sprints followed by silent supervised problem-solving hours to convert near-misses into top-1% national ranks.",
        syllabusHighlights: [
          "Custom weakness diagnostic in Week 1 before syllabus pacing",
          "38 full-syllabus mock papers with line-item accuracy tracking",
        ],
        nextStart: "19 May",
      },
    ],
  },
  timetableSection: {
    eyebrow: "Batch Timings",
    title: "Predictable schedules designed around Bengaluru school commutes.",
    subtitle:
      "Morning cohorts wrap up before 08:45 AM; after-school cohorts start post 04:00 PM. Filter by shift to inspect remaining seats and pre-fill your demo booking.",
    shifts: [
      { id: "All", label: "All Shifts" },
      { id: "Morning", label: "Morning · 06:30" },
      { id: "Afternoon", label: "Afternoon · 16:00" },
      { id: "Weekend", label: "Weekend · Sat–Sun" },
    ],
    batches: [
      {
        id: "batch-j1-morn",
        batchCode: "JEE-M1",
        courseId: "jee-integrated-2yr",
        courseTitle: "JEE Main + Advanced Integrated (XI)",
        category: "JEE",
        shift: "Morning",
        scheduleType: "Weekday",
        days: "Mon · Wed · Fri · Sat",
        timing: "06:30 – 08:30 AM",
        facultyLead: "Dr. Raghavendra Rao",
        wing: "Hall A · Floor 2",
        seatsRemaining: 5,
      },
      {
        id: "batch-j2-aft",
        batchCode: "JEE-A2",
        courseId: "jee-integrated-2yr",
        courseTitle: "JEE Main + Advanced Integrated (XII)",
        category: "JEE",
        shift: "Afternoon",
        scheduleType: "Weekday",
        days: "Tue · Thu · Fri · Sun",
        timing: "04:15 – 06:30 PM",
        facultyLead: "Prof. Ananya Deshmukh",
        wing: "Hall B · Floor 2",
        seatsRemaining: 3,
      },
      {
        id: "batch-n1-morn",
        batchCode: "NEET-M1",
        courseId: "neet-medical-2yr",
        courseTitle: "NEET UG Medical Precision (XI)",
        category: "NEET",
        shift: "Morning",
        scheduleType: "Weekday",
        days: "Mon · Tue · Thu · Sat",
        timing: "06:45 – 08:45 AM",
        facultyLead: "Dr. Kavita Subramanian",
        wing: "Bio Studio · Floor 1",
        seatsRemaining: 6,
      },
      {
        id: "batch-n2-aft",
        batchCode: "NEET-A1",
        courseId: "neet-medical-2yr",
        courseTitle: "NEET UG Medical Precision (XII)",
        category: "NEET",
        shift: "Afternoon",
        scheduleType: "Weekday",
        days: "Mon · Wed · Fri · Sun",
        timing: "04:00 – 06:15 PM",
        facultyLead: "Dr. Kavita Subramanian",
        wing: "Bio Studio · Floor 1",
        seatsRemaining: 4,
      },
      {
        id: "batch-c1-aft",
        batchCode: "CBSE-A1",
        courseId: "cbse-pcm-xii",
        courseTitle: "CBSE Class XII Boards (PCM / PCB)",
        category: "CBSE",
        shift: "Afternoon",
        scheduleType: "Weekday",
        days: "Tue · Thu · Sat",
        timing: "05:00 – 07:00 PM",
        facultyLead: "Siddharth Kulkarni",
        wing: "Seminar 2B",
        seatsRemaining: 7,
      },
      {
        id: "batch-f1-wknd",
        batchCode: "FND-W1",
        courseId: "foundation-viii-x",
        courseTitle: "Junior Olympiad & Foundation (VIII–X)",
        category: "Foundation",
        shift: "Weekend",
        scheduleType: "Weekend",
        days: "Sat (4–6 PM) · Sun (9–12)",
        timing: "Sat 16:00 & Sun 09:00",
        facultyLead: "Meera Krishnan",
        wing: "Seminar 1A",
        seatsRemaining: 8,
      },
      {
        id: "batch-d1-morn",
        batchCode: "RNK-M1",
        courseId: "jee-neet-repeater",
        courseTitle: "Sankhya Dropper / Ranker Cohort",
        category: "JEE",
        shift: "Morning",
        scheduleType: "Weekday",
        days: "Mon to Sat",
        timing: "08:45 AM – 01:15 PM",
        facultyLead: "Dr. Raghavendra Rao",
        wing: "Reading Wing · Floor 3",
        seatsRemaining: 2,
      },
    ],
  },
  processSection: {
    eyebrow: "Our Pedagogy",
    title: "Four disciplined weekly rhythms that replace cramming with clarity.",
    subtitle:
      "Every lecture, paper check, and parent review is led by full-time senior mentors—never rotating teaching assistants.",
    steps: [
      {
        stepNumber: "01",
        title: "Diagnostic Baseline",
        description:
          "Before joining, students take a calm 45-minute concept diagnostic so they enter a cohort matched to their current pace and strengths.",
      },
      {
        stepNumber: "02",
        title: "Concept Sprints",
        description:
          "90-minute chalkboard derivations in rooms of 24 or fewer, paired with 30 minutes of supervised live problem solving on the spot.",
      },
      {
        stepNumber: "03",
        title: "Weekly Mock Audits",
        description:
          "Timed NTA computer-based or OMR tests every alternate Sunday, tracking accuracy, negative-marking habits, and topic stamina.",
      },
      {
        stepNumber: "04",
        title: "1-on-1 Mentor Reviews",
        description:
          "Missed questions go into a personal Error Dossier reviewed individually with your subject lead and shared transparently with parents.",
      },
    ],
    facultyHeading: "Led by full-time senior faculty",
    members: [
      {
        id: "fac-rao",
        initials: "RR",
        name: "Dr. Raghavendra Rao",
        role: "Physics Lead & Academic Dean",
        credentials: "Ph.D. Physics, IISc Bengaluru",
        experience: "14 Years Mentoring",
        focus: "Mechanics, Electrodynamics & JEE Advanced Experimental Problems",
      },
      {
        id: "fac-deshmukh",
        initials: "AD",
        name: "Prof. Ananya Deshmukh",
        role: "Mathematics Chair",
        credentials: "M.Tech, IIT Bombay",
        experience: "11 Years Mentoring",
        focus: "Calculus, Coordinate Geometry & IOQM Number Theory",
      },
      {
        id: "fac-subramanian",
        initials: "KS",
        name: "Dr. Kavita Subramanian",
        role: "Biology & NEET Mentor",
        credentials: "M.Sc. Life Sciences, AIIMS Research Fellow",
        experience: "12 Years Mentoring",
        focus: "NCERT Line-by-Line Genetics, Physiology & OMR Speed",
      },
      {
        id: "fac-kulkarni",
        initials: "SK",
        name: "Siddharth Kulkarni",
        role: "Chemistry Lead",
        credentials: "M.Sc. Chemistry, IIT Madras",
        experience: "9 Years Mentoring",
        focus: "Organic Mechanisms, Equilibrium & CBSE Board Precision",
      },
    ],
  },
  resultsSection: {
    eyebrow: "Results & Study Spaces",
    title: "Verified cohort outcomes and the quiet rooms behind them.",
    subtitle:
      "Every rank belongs to a full-term classroom student mentored in our Indiranagar cohorts.",
    disclaimer:
      "Sample showcase dataset included for template demonstration. Replace with your institute's audited student roll in site.config.ts.",
    years: [
      {
        year: "2026",
        headline: "2026 Classroom Cohort · 64 Appeared",
        ledger: [
          {
            label: "JEE Main ≥ 99 Percentile",
            value: "11 / 28",
            detail: "39.2% of classroom JEE cohort",
          },
          {
            label: "NEET UG ≥ 640 / 720",
            value: "09 / 21",
            detail: "Government medical seat qualifiers",
          },
          {
            label: "CBSE Class XII ≥ 95%",
            value: "14 / 15",
            detail: "96.4% median PCM/PCB aggregate",
          },
          {
            label: "Full-Term Attendance",
            value: "94%",
            detail: "Tracked across 38 weekly mock cycles",
          },
        ],
        toppers: [
          {
            id: "top-26-1",
            initials: "AV",
            name: "Aarav Venkataraman",
            exam: "JEE Main & Advanced 2026",
            score: "281 / 300",
            rankOrPercentile: "99.78 %ile · AIR 614 (Adv.)",
            previousSchool: "National Public School, Indiranagar",
            destination: "IIT Madras (CSE Track)",
            subjectBreakdown: "PHY 96 · CHEM 93 · MATH 92",
            quote:
              "Having only 21 students in the morning batch meant Dr. Rao checked my rough-sheet approach every single week.",
          },
          {
            id: "top-26-2",
            initials: "SM",
            name: "Shreya Menon",
            exam: "NEET UG 2026",
            score: "695 / 720",
            rankOrPercentile: "AIR 342 (General)",
            previousSchool: "Kendriya Vidyalaya MEG",
            destination: "BMCRI Bengaluru",
            subjectBreakdown: "BIO 355 · CHEM 175 · PHY 165",
            quote:
              "Our Sunday OMR error notebooks stopped my silly mistakes in Assertion-Reason questions completely.",
          },
          {
            id: "top-26-3",
            initials: "DK",
            name: "Devansh Kulkarni",
            exam: "CBSE Class XII 2026",
            score: "493 / 500",
            rankOrPercentile: "98.6% Aggregate",
            previousSchool: "Delhi Public School East",
            destination: "BITS Pilani (ECE)",
            subjectBreakdown: "MATH 100 · PHY 99 · CHEM 98",
            quote:
              "Clear derivation templates saved hours of scattered revision before the February pre-boards.",
          },
        ],
      },
      {
        year: "2025",
        headline: "2025 Classroom Cohort · 58 Appeared",
        ledger: [
          {
            label: "JEE Main ≥ 99 Percentile",
            value: "09 / 25",
            detail: "36.0% of classroom JEE cohort",
          },
          {
            label: "NEET UG ≥ 640 / 720",
            value: "08 / 19",
            detail: "All 8 placed in state & AIQ colleges",
          },
          {
            label: "CBSE Class XII ≥ 95%",
            value: "12 / 14",
            detail: "Zero compartment or below-85% scores",
          },
          {
            label: "IOQM Regional Qualifiers",
            value: "07",
            detail: "From Junior Foundation VIII–X track",
          },
        ],
        toppers: [
          {
            id: "top-25-1",
            initials: "TN",
            name: "Tanvi Narasimhan",
            exam: "NEET UG 2025",
            score: "688 / 720",
            rankOrPercentile: "AIR 518",
            previousSchool: "Gear Innovative International",
            destination: "JIPMER Puducherry",
            subjectBreakdown: "BIO 350 · CHEM 173 · PHY 165",
            quote:
              "Calm classrooms without loudspeakers or 200-student crowds helped me focus deeply.",
          },
          {
            id: "top-25-2",
            initials: "RP",
            name: "Rohan Patwardhan",
            exam: "JEE Advanced 2025",
            score: "264 / 360",
            rankOrPercentile: "AIR 912",
            previousSchool: "NPS Koramangala",
            destination: "IIT Bombay (Electrical)",
            subjectBreakdown: "PHY 98 · MATH 89 · CHEM 77",
            quote:
              "The Sankhya reading room and Saturday problem clinics turned rotational mechanics into my strongest scoring unit.",
          },
          {
            id: "top-25-3",
            initials: "IH",
            name: "Ishaan Hegde",
            exam: "CBSE Class XII 2025",
            score: "491 / 500",
            rankOrPercentile: "98.2% Aggregate",
            previousSchool: "Frank Anthony Public School",
            destination: "NITK Surathkal",
            subjectBreakdown: "CHEM 99 · PHY 98 · MATH 98",
            quote:
              "Weekly graded answer scripts taught us how examiners award step-by-step marks.",
          },
        ],
      },
    ],
    galleryHeading: "Inside the Indiranagar Campus",
    gallerySubtitle:
      "Select any photograph to inspect our 24-seat seminar room and quiet reading desk environment.",
    gallery: [
      {
        id: "gal-classroom",
        src: "/images/classroom-atelier.jpg",
        alt: "Quiet minimalist seminar room with slate chalkboard, parabola chalk curve, pale oak desks, and soft window light",
        title: "Small-Cohort Seminar Wing",
        roomLabel: "Hall A & Room 2B · Max 24 Desks",
        caption:
          "Acoustic timber panels, natural north window light, and matte slate boards designed for distraction-free 90-minute derivations.",
      },
      {
        id: "gal-study-desk",
        src: "/images/hero-study-desk.jpg",
        alt: "Minimalist ash wood study desk with open cotton notebook, brass compass, fountain pen, and hardcover reference books in morning light",
        title: "Supervised Reading Room",
        roomLabel: "Floor 3 · Open Mon–Sat until 07:30 PM",
        caption:
          "Quiet assigned study desks available to enrolled JEE, NEET, and Ranker students for post-class practice and Sunday error clinics.",
      },
    ],
  },
  testimonialsSection: {
    eyebrow: "Parent & Student Voices",
    title: "What families notice in the first 30 days.",
    subtitle:
      "Honest reflections from parents and alumni across our Indiranagar morning and after-school cohorts.",
    items: [
      {
        id: "test-1",
        quote:
          "My daughter moved from a 180-student lecture hall where she was hesitant to raise her hand. At Sankalp, Dr. Kavita knew every student's weak NCERT chapters within three weeks.",
        author: "Meenakshi Menon",
        role: "Parent of Shreya Menon (AIR 342, NEET UG 2026)",
        cohort: "NEET Precision Morning Batch",
      },
      {
        id: "test-2",
        quote:
          "Instead of chasing ten different reference books, the weekly Error Dossier forced me to fix the exact algebraic slips costing me 35 marks in mock tests.",
        author: "Aarav Venkataraman",
        role: "IIT Madras (CSE Track) · 99.78 %ile JEE Main",
        cohort: "JEE Integrated 2024–26",
      },
      {
        id: "test-3",
        quote:
          "The 06:30 to 08:30 AM timing let our son attend regular school comfortably and still finish Physics and Math problem sets before evening.",
        author: "Suresh & Vidya Kulkarni",
        role: "Parents of Devansh Kulkarni (98.6% CBSE XII)",
        cohort: "Morning Integrated Cohort",
      },
      {
        id: "test-4",
        quote:
          "Our weekend Foundation classes never felt like pressure-cooker coaching. We proved geometry theorems on the board and genuinely looked forward to Saturday evenings.",
        author: "Anirudh Pai",
        role: "IOQM Regional Qualifier · Class X",
        cohort: "Junior Foundation Track",
      },
    ],
  },
  pricingSection: {
    eyebrow: "Transparent Tuition",
    title: "Clear INR fee structure with zero hidden test-series charges.",
    subtitle:
      "Every fee includes printed module workbooks, weekly mock evaluations, and Sunday clinic access. Switch between Term and Full-Year payment views.",
    termToggleLabel: "Term (2 Instalments)",
    annualToggleLabel: "Full-Year Single Payment",
    annualBadge: "Save up to ₹3,000",
    scholarshipNote:
      "Merit waivers of 15% to 40% are awarded through our 60-minute Sunday Scholarship Assessment.",
    tiers: [
      {
        id: "tier-foundation",
        courseId: "foundation-viii-x",
        trackLabel: "Classes VIII – X",
        title: "Junior Olympiad & Foundation",
        subtitle: "200 hours · Weekend / After-school · Max 18 seats",
        termFeeInr: "₹18,000",
        termNote: "per term (2 instalments of ₹18,000)",
        annualFeeInr: "₹34,500",
        annualNote: "one-time annual fee (save ₹1,500)",
        includes: [
          "Printed Olympiad & NCERT concept workbooks",
          "Monthly conceptual checkpoints & parent report",
          "IOQM & NSEJS problem-solving workshops",
        ],
        ctaLabel: "Book Foundation Demo",
      },
      {
        id: "tier-jee",
        courseId: "jee-integrated-2yr",
        trackLabel: "Most Popular · Class XI & XII",
        title: "JEE Main + Advanced Integrated",
        subtitle: "480 hours/yr · Morning or Afternoon · Max 24 seats",
        termFeeInr: "₹38,500",
        termNote: "per term (2 instalments of ₹38,500)",
        annualFeeInr: "₹74,000",
        annualNote: "one-time annual fee (save ₹3,000)",
        highlighted: true,
        includes: [
          "Complete PCM printed module set & Irodov sheets",
          "Bi-weekly 3-hour NTA CBT mock tests + error dossier",
          "Sunday Rank-Booster & 1-on-1 Doubt Clinic",
          "Private batch video archive for missed school days",
        ],
        ctaLabel: "Book JEE Demo",
      },
      {
        id: "tier-neet",
        courseId: "neet-medical-2yr",
        trackLabel: "Class XI & XII PCB",
        title: "NEET UG Medical Precision",
        subtitle: "460 hours/yr · OMR speed labs · Max 24 seats",
        termFeeInr: "₹35,500",
        termNote: "per term (2 instalments of ₹35,500)",
        annualFeeInr: "₹68,000",
        annualNote: "one-time annual fee (save ₹3,000)",
        includes: [
          "Line-by-line NCERT Biology & diagram dossiers",
          "Daily 45-minute timed OMR practice sheets",
          "21-day Academic Dean score & accuracy review",
          "CBSE Board subjective alignment included",
        ],
        ctaLabel: "Book NEET Demo",
      },
    ],
  },
  faqSection: {
    eyebrow: "Admissions FAQ",
    title: "Questions parents ask before choosing a batch.",
    subtitle: "Straightforward policies on batch caps, missed classes, fees, and scholarships.",
    items: [
      {
        id: "faq-1",
        question: "Why do you cap every batch strictly at 24 students?",
        answer:
          "In a 24-seat room, every student sits within three rows of the chalkboard and has their rough-work inspected during the 30-minute live problem sprint. We open a parallel shift rather than crowding an existing room.",
      },
      {
        id: "faq-2",
        question: "What happens if my child misses a class due to school exams?",
        answer:
          "Every classroom session is archived as a crisp HD board-recording accessible to enrolled batch students, and our Sunday Doubt Clinic includes a dedicated catch-up desk with subject faculty.",
      },
      {
        id: "faq-3",
        question: "Are tuition fees payable in instalments?",
        answer:
          "Yes. Annual courses can be split into two term instalments (April and September) with zero interest or processing charge. Printed study workbooks and mock test series are already included.",
      },
      {
        id: "faq-4",
        question: "How does the Sunday Scholarship Assessment work?",
        answer:
          "It is a 60-minute conceptual paper based strictly on your child's current NCERT grade level—no out-of-syllabus tricks. Top performers receive 15% to 40% tuition waivers.",
      },
      {
        id: "faq-5",
        question: "Do CBSE Board students and JEE/NEET aspirants share the same batch?",
        answer:
          "No. While fundamentals overlap, CBSE Board batches focus explicitly on subjective step-marking and derivations, whereas JEE and NEET cohorts train on objective speed and multi-concept problems.",
      },
    ],
  },
  demoBooking: {
    eyebrow: "Demo Class & Campus",
    title: "Attend one live classroom session before enrolling.",
    subtitle:
      "Experience our 24-seat pace first-hand. Reserve a trial seat below—our academic coordinator confirms your timing within 2 hours on WhatsApp.",
    highlights: [
      "Zero registration fee for the 90-minute trial session",
      "Complimentary 45-minute diagnostic baseline review for parents",
      "Walk-in campus tour available Mon–Sat, 09:00 AM – 07:00 PM",
    ],
    formLabels: {
      studentName: "Student Full Name",
      studentNamePlaceholder: "e.g., Aditi Sharma",
      parentPhone: "Parent WhatsApp Number",
      parentPhonePlaceholder: "+91 98450 00000",
      courseSelect: "Target Course Track",
      batchSelect: "Preferred Batch Timing",
      modeLabel: "Preferred Attendance Mode",
      modes: ["Offline Classroom (Indiranagar)", "Live Hybrid Stream"],
      scholarshipInterest: "Also reserve a Sunday Scholarship Assessment seat (10:00 AM)",
      submitButton: "Reserve Demo Seat",
      whatsappDispatchButton: "Send Booking on WhatsApp",
      resetButton: "Book Another Student",
      successTitle: "Demo Seat Provisionally Reserved",
      successNote:
        "Show this reference code at our Indiranagar reception or tap below to receive the classroom sheet on WhatsApp.",
    },
  },
  contact: {
    addressLine1: "42, 12th Main Road, HAL 2nd Stage",
    addressLine2: "Indiranagar, Bengaluru",
    landmark: "450m from Indiranagar Metro Station (Exit B)",
    cityPin: "Karnataka 560038",
    phoneDisplay: "+91 98450 00112",
    phoneHref: "tel:+919845000112",
    email: "admissions@sankalpstudy.example",
    officeHours: "Mon – Sat · 08:30 AM – 07:30 PM | Sun · 09:00 AM – 01:30 PM",
    whatsapp: {
      numberE164: "919845000112",
      buttonLabel: "WhatsApp Admissions",
      defaultMessage:
        "Namaste! I would like details about batch timings and a free demo class at Sankalp Study Circle.",
    },
    googleMaps: {
      embedUrl:
        "https://maps.google.com/maps?q=Indiranagar%2012th%20Main%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=12th+Main+Road+Indiranagar+Bengaluru",
      title: "Sankalp Study Circle — Indiranagar Campus Map",
    },
  },
  footer: {
    copyright: "© 2026 Sankalp Study Circle. All rights reserved.",
    note: "Built for quiet academic focus · Replace sample data in site.config.ts.",
    columns: [
      {
        heading: "Tracks",
        links: [
          { label: "JEE Integrated", href: "#courses" },
          { label: "NEET Precision", href: "#courses" },
          { label: "CBSE Class XII", href: "#courses" },
          { label: "Foundation VIII–X", href: "#courses" },
        ],
      },
      {
        heading: "Centre",
        links: [
          { label: "Batch Timings", href: "#timetable" },
          { label: "Results & Gallery", href: "#results" },
          { label: "Tuition & Fees", href: "#pricing" },
          { label: "Book Free Demo", href: "#demo-booking" },
        ],
      },
    ],
  },
};
