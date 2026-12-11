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

export interface CourseItem {
  id: string;
  code: string;
  category: CourseCategory;
  title: string;
  eligibility: string;
  duration: string;
  mode: string;
  batchCap: number;
  feeInr: string;
  feeNote: string;
  featured?: boolean;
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

export interface FacultyMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  credentials: string;
  experience: string;
  focus: string;
}

export interface PedagogyStep {
  index: string;
  title: string;
  description: string;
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
    established: string;
    city: string;
    folioLabel: string;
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
    folioCode: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    studioImage: {
      src: string;
      alt: string;
      caption: string;
    };
    bentoNotice: {
      code: string;
      label: string;
      title: string;
      detail: string;
    };
    bentoScholarship: {
      code: string;
      label: string;
      date: string;
      detail: string;
      ctaLabel: string;
    };
  };
  coursesSection: {
    index: string;
    title: string;
    subtitle: string;
    categories: { id: "All" | CourseCategory; label: string }[];
    items: CourseItem[];
  };
  timetableSection: {
    index: string;
    title: string;
    subtitle: string;
    classroomImage: {
      src: string;
      alt: string;
      caption: string;
    };
    shifts: { id: "All" | BatchShift; label: string }[];
    batches: BatchSlot[];
  };
  resultsSection: {
    index: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    years: YearResults[];
  };
  facultySection: {
    index: string;
    title: string;
    subtitle: string;
    pedagogySteps: PedagogyStep[];
    members: FacultyMember[];
  };
  demoBooking: {
    index: string;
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
      submitButton: string;
      whatsappDispatchButton: string;
      resetButton: string;
      successTitle: string;
      successNote: string;
    };
  };
  faqSection: {
    index: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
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
    established: "EST. 2016",
    city: "Indiranagar, Bengaluru",
    folioLabel: "01 / BENGALURU ACADEMIC STUDIO · EST. 2016",
  },
  seo: {
    title: "Sankalp Study Circle — Minimal JEE, NEET & CBSE Coaching in Bengaluru",
    description:
      "Quiet, 24-student coaching cohorts for JEE Main & Advanced, NEET UG, CBSE Class XI–XII, and Foundation VIII–X in Indiranagar, Bengaluru. View batch timings, topper honours, and book a diagnostic demo class.",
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
      highlight: "#B45309",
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
      highlight: "#F59E0B",
    },
  },
  nav: {
    links: [
      { label: "Courses", href: "#courses" },
      { label: "Timetable", href: "#timetable" },
      { label: "Results", href: "#results" },
      { label: "Faculty", href: "#faculty" },
      { label: "FAQ", href: "#faq" },
    ],
    ctaLabel: "Book Demo",
    ctaHref: "#demo-booking",
  },
  hero: {
    folioCode: "01 / BENGALURU ACADEMIC STUDIO · EST. 2016",
    headline: "Quiet focus.",
    headlineAccent: "Measurable rank leaps.",
    subheadline:
      "We cap every classroom at 24 students so no doubt goes unanswered. Structured NCERT-to-Olympiad progressions, weekly paper diagnostics, and direct faculty mentorship for Classes VIII–XII.",
    primaryCta: {
      label: "Book a Free Demo Class",
      href: "#demo-booking",
    },
    secondaryCta: {
      label: "Inspect Batch Timings",
      href: "#timetable",
    },
    studioImage: {
      src: "/images/hero-study-desk.jpg",
      alt: "Minimalist ash wood study desk with open cotton notebook, brass compass, fountain pen, and reference books in morning light",
      caption: "FIG. 01 — INDIRANAGAR READING ROOM & PROBLEM LAB",
    },
    bentoNotice: {
      code: "CYCLE 2026–27",
      label: "ADMISSIONS OPEN",
      title: "Max 24 seats per classroom",
      detail:
        "Morning (06:30) and After-School (16:00) cohorts now open for diagnostic placement.",
    },
    bentoScholarship: {
      code: "ASSESSMENT",
      label: "SCHOLARSHIP TEST",
      date: "Sunday · 10:00 AM",
      detail: "Up to 40% tuition waiver based on conceptual aptitude.",
      ctaLabel: "Reserve Sunday Slot",
    },
  },
  coursesSection: {
    index: "02 / CURRICULUM TRACKS",
    title: "Structured courses built around NCERT mastery and competitive rigour.",
    subtitle:
      "Transparent annual fees in INR, printed module workbooks included, and zero hidden test-series charges. Filter by exam track to compare durations and reserve a demo.",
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
        code: "TRK-01",
        category: "JEE",
        title: "JEE Main + Advanced Integrated",
        eligibility: "Class XI & XII Science",
        duration: "24 Months · 480 Hrs/yr",
        mode: "Offline + Recorded Archive",
        batchCap: 24,
        feeInr: "₹74,000 / yr",
        feeNote: "2 instalments · Study modules & CBT series included",
        featured: true,
        summary:
          "First-principles Physics, physical & organic Chemistry, and Calculus problem workshops designed to build speed under JEE Advanced multi-concept pressure.",
        syllabusHighlights: [
          "Complete Class XI–XII NCERT + Irodov & Black Book problem sets",
          "Bi-weekly 3-hour NTA Computer-Based Mock Tests with error logs",
          "Dedicated Sunday Doubt & Rank-Booster Clinic (10 AM – 1 PM)",
        ],
        nextStart: "14 Apr & 05 May",
      },
      {
        id: "neet-medical-2yr",
        code: "TRK-02",
        category: "NEET",
        title: "NEET UG Medical Precision Track",
        eligibility: "Class XI & XII PCB",
        duration: "24 Months · 460 Hrs/yr",
        mode: "Offline + OMR Labs",
        batchCap: 24,
        feeInr: "₹68,000 / yr",
        feeNote: "2 instalments · Line-by-line NCERT Biology dossiers",
        featured: true,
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
        code: "TRK-03",
        category: "CBSE",
        title: "CBSE Class XII Boards Excellence",
        eligibility: "Class XII (PCM / PCB)",
        duration: "10 Months · 260 Hrs",
        mode: "Offline Classroom",
        batchCap: 20,
        feeInr: "₹42,000 / yr",
        feeNote: "Term-wise split available",
        summary:
          "Step-marking mastery, derivation notebooks, and case-study writing practice aligned with the latest CBSE sample paper pattern.",
        syllabusHighlights: [
          "6 full pre-board evaluations graded with CBSE marking rubrics",
          "Practical viva & investigatory project mentoring",
        ],
        nextStart: "02 Apr",
      },
      {
        id: "foundation-viii-x",
        code: "TRK-04",
        category: "Foundation",
        title: "Junior Olympiad & Foundation",
        eligibility: "Classes VIII, IX & X",
        duration: "10 Months · 200 Hrs",
        mode: "After-School / Weekend",
        batchCap: 18,
        feeInr: "₹34,500 / yr",
        feeNote: "Includes Olympiad workbook kit",
        summary:
          "Early mathematical reasoning, IOQM/NSEJS orientation, and rock-solid school Science fundamentals without rote overload.",
        syllabusHighlights: [
          "Logic puzzles, geometry proofs & experimental physics demos",
          "Zero late-night workload; structured school-exam balance",
        ],
        nextStart: "21 Apr",
      },
      {
        id: "jee-neet-repeater",
        code: "TRK-05",
        category: "JEE",
        title: "Sankalp Sankhya Dropper / Ranker",
        eligibility: "Class XII Passed (JEE / NEET)",
        duration: "9 Months · Intensive",
        mode: "Morning Full-Time",
        batchCap: 20,
        feeInr: "₹79,000 / yr",
        feeNote: "Includes daily supervised reading-room desk",
        summary:
          "Focused morning classroom sprints followed by silent supervised problem-solving hours to convert near-misses into top-1% ranks.",
        syllabusHighlights: [
          "Custom weakness diagnostic in Week 1 before batch syllabus begins",
          "38 full-syllabus mock papers with line-item accuracy tracking",
        ],
        nextStart: "19 May",
      },
    ],
  },
  timetableSection: {
    index: "03 / BATCH TIMINGS",
    title: "Predictable batch schedules designed around Bengaluru school hours.",
    subtitle:
      "Every cohort runs on fixed weekly timings with reserved desk space. Filter by shift to check real-time seat availability and reserve a trial class.",
    classroomImage: {
      src: "/images/classroom-atelier.jpg",
      alt: "Quiet minimalist seminar room with slate chalkboard, parabola chalk curve, pale oak desks, and soft window light",
      caption: "ROOM 2B — SMALL-COHORT SEMINAR WING, INDIRANAGAR",
    },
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
        days: "Mon to Sat",
        timing: "08:45 AM – 01:15 PM",
        facultyLead: "Dr. Raghavendra Rao",
        wing: "Reading Wing · Floor 3",
        seatsRemaining: 2,
      },
    ],
  },
  resultsSection: {
    index: "04 / RESULTS & TOPPERS",
    title: "Verified cohort outcomes, reported without inflated averages.",
    subtitle:
      "Every rank listed below belongs to a full-term classroom student mentored across our 24-seat cohorts in Indiranagar.",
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
  },
  facultySection: {
    index: "05 / FACULTY & METHOD",
    title: "Taught exclusively by full-time senior mentors, never rotating interns.",
    subtitle:
      "Every lecture, paper check, and parent conference is handled by the subject lead who designs your child's module.",
    pedagogySteps: [
      {
        index: "01",
        title: "Diagnostic Baseline",
        description:
          "Before admission, students take a 45-minute concept check so they join a batch matched to their current pace.",
      },
      {
        index: "02",
        title: "24-Seat Chalkboard Sprints",
        description:
          "90-minute interactive derivations on slate boards followed by 30 minutes of supervised live problem solving.",
      },
      {
        index: "03",
        title: "Sunday Error Clinics",
        description:
          "Every test question missed is logged into a personal Error Dossier and resolved one-on-one on Sunday mornings.",
      },
    ],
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
  demoBooking: {
    index: "06 / DEMO CLASS & CAMPUS",
    title: "Attend one live classroom session before enrolling.",
    subtitle:
      "Experience our 24-seat pace first-hand. Pick a course and preferred shift below—our academic coordinator confirms your seat within 2 hours via WhatsApp.",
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
      submitButton: "Reserve Demo Seat",
      whatsappDispatchButton: "Send Booking on WhatsApp",
      resetButton: "Book Another Student",
      successTitle: "Demo Seat Provisionally Reserved",
      successNote:
        "Show this reference code at our Indiranagar reception or tap below to receive the classroom sheet on WhatsApp.",
    },
  },
  faqSection: {
    index: "07 / ADMISSIONS FAQ",
    title: "Questions parents ask before choosing a batch.",
    subtitle: "Clear policies on fees, missed lectures, and scholarship testing.",
    items: [
      {
        id: "faq-1",
        question: "What happens if my child misses a class due to school exams?",
        answer:
          "Every classroom session is archived as a crisp HD board-recording accessible only to enrolled batch students, and the Sunday Error Clinic includes a dedicated catch-up desk.",
      },
      {
        id: "faq-2",
        question: "Are tuition fees payable in instalments?",
        answer:
          "Yes. Annual courses can be split into two equal 50/50 term instalments (April and September) with zero interest or processing fee. Study workbooks and CBT tests are included.",
      },
      {
        id: "faq-3",
        question: "How does the Sunday Scholarship Assessment work?",
        answer:
          "It is a 60-minute conceptual paper based on your child's current NCERT grade level—no out-of-syllabus tricks. Top performers receive 15% to 40% tuition waivers.",
      },
      {
        id: "faq-4",
        question: "Do CBSE Board students and JEE/NEET aspirants share the same batch?",
        answer:
          "No. While fundamentals overlap, CBSE Board batches focus explicitly on subjective step-marking and derivations, whereas JEE and NEET cohorts train on objective speed and multi-concept problems.",
      },
    ],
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
          { label: "Results & Toppers", href: "#results" },
          { label: "Senior Faculty", href: "#faculty" },
          { label: "Book Free Demo", href: "#demo-booking" },
        ],
      },
    ],
  },
};
