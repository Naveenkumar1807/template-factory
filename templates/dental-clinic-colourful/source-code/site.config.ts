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
  accentSoft: string;
}

export interface TrustItem {
  id: string;
  label: string;
  detail: string;
  icon: "shield" | "sparkles" | "star" | "wallet";
}

export interface TreatmentItem {
  id: string;
  title: string;
  category:
    | "Preventive & Hygiene"
    | "Cosmetic & Aligners"
    | "Implants & Prosthetics"
    | "Paediatric & Braces";
  startingFee: string;
  duration: string;
  comfortNote: string;
  summary: string;
  includes: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface DoctorProfile {
  id: string;
  initials: string;
  name: string;
  role: string;
  qualification: string;
  dciNumber: string;
  experience: string;
  languages: string;
  availability: string;
  bio: string;
  specialties: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  suiteTag: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface CareStory {
  id: string;
  patientName: string;
  neighbourhood: string;
  treatment: string;
  visitContext: string;
  quote: string;
}

export interface PricingTierVariant {
  price: string;
  cadence: string;
  emiNote: string;
  highlights: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  featured?: boolean;
  bookingTarget: string;
  individual: PricingTierVariant;
  family: PricingTierVariant;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClinicTiming {
  days: string;
  hours: string;
  note: string;
}

export const siteConfig = {
  seo: {
    title:
      "Kiran Smile Studio | Multi-Specialty Dental & Implant Clinic, Bengaluru",
    description:
      "Calm, editorial-grade multi-specialty dental clinic in Koramangala, Bengaluru. MDS specialists, transparent INR care plans, 3D digital scanning, Class-B sterilisation, and instant WhatsApp booking.",
    keywords: [
      "dental clinic Bengaluru",
      "dentist Koramangala",
      "clear aligners India",
      "painless root canal Bengaluru",
      "paediatric dentist",
      "dental implants INR",
    ],
    siteUrl: "https://kiransmilestudio.in",
    locale: "en_IN",
    ogImage: "/images/hero-clinic.jpg",
  },

  theme: {
    defaultMode: "light" as "light" | "dark",
    lightLabel: "Morning",
    darkLabel: "Evening",
    light: {
      canvas: "#FBF9F5",
      surface: "#F2EFE8",
      card: "#FFFFFF",
      ink: "#141B2D",
      muted: "#4A5568",
      border: "#DFD9CE",
      accent: "#0D9488",
      accentHover: "#0F766E",
      accentInk: "#FFFFFF",
      accentSoft: "rgba(13, 148, 136, 0.1)",
    } satisfies ThemePalette,
    dark: {
      canvas: "#0D131F",
      surface: "#151E2E",
      card: "#1C273B",
      ink: "#F4F6FA",
      muted: "#9FB0C7",
      border: "#29354B",
      accent: "#2DD4BF",
      accentHover: "#5EEAD4",
      accentInk: "#0D131F",
      accentSoft: "rgba(45, 212, 191, 0.14)",
    } satisfies ThemePalette,
  },

  brand: {
    name: "Kiran Smile Studio",
    shortName: "Kiran Dental",
    tagline: "Multi-Specialty Dental & Implant Studio",
    locationLabel: "Koramangala 4th Block, Bengaluru",
    registrationNote: "KSDC Reg. A-18420 · Class-B Sterile Practice",
  },

  nav: {
    links: [
      { label: "Treatments", href: "#treatments" },
      { label: "Process", href: "#process" },
      { label: "Doctors", href: "#doctors" },
      { label: "Gallery", href: "#gallery" },
      { label: "Pricing", href: "#pricing" },
    ],
    ctaLabel: "Book Visit",
    ctaHref: "#appointment",
  },

  hero: {
    headline: "Calm, precision dentistry crafted for Indian families.",
    subheadline:
      "Four MDS specialists under one Koramangala roof—offering 3D digital scanning, painless root canals, clear aligners, and written INR care plans until 8:30 PM.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Explore Care Plans",
    image: "/images/hero-clinic.jpg",
    imageAlt:
      "Sunlit Kiran Smile Studio operatory featuring a sea-glass teal dental chair, fluted wood cabinetry, and calm ceramic interiors",
  },

  trustStrip: {
    items: [
      {
        id: "dci",
        label: "DCI & KSDC Accredited",
        detail: "Reg. No. A-18420 · 4 MDS Specialists",
        icon: "shield",
      },
      {
        id: "sterile",
        label: "134°C Class-B Sterilisation",
        detail: "7-step pouch-sealed autoclave workflow",
        icon: "sparkles",
      },
      {
        id: "rating",
        label: "4.9 / 5 Patient Care Rating",
        detail: "640+ verified Bengaluru family visits",
        icon: "star",
      },
      {
        id: "inr",
        label: "Transparent INR & 0% EMI",
        detail: "Written itemised plan before every procedure",
        icon: "wallet",
      },
    ] satisfies TrustItem[],
  },

  treatments: {
    heading: "Treatments & Transparent INR Fees",
    subheading:
      "Every first visit begins with an intraoral HD camera walkthrough and a written INR fee breakdown—never chairside surprises.",
    categories: [
      "All",
      "Preventive & Hygiene",
      "Cosmetic & Aligners",
      "Implants & Prosthetics",
      "Paediatric & Braces",
    ] as const,
    items: [
      {
        id: "checkup-scaling",
        title: "Smile Checkup & Ultrasonic Scaling",
        category: "Preventive & Hygiene",
        startingFee: "From ₹1,200",
        duration: "35 mins",
        comfortNote: "Warm-water Piezo tip for zero sensitivity",
        summary:
          "Full-mouth digital screening, intraoral HD tour, gentle ultrasonic tartar removal, and mineral stain polishing.",
        includes: [
          "2 digital RVG X-rays if indicated",
          "Enamel fluoride varnish option",
          "Personalised home-care guide",
        ],
        image: "/images/hero-clinic.jpg",
        imageAlt:
          "Sunlit dental operatory chair prepared for comprehensive smile checkup and ultrasonic hygiene",
      },
      {
        id: "micro-root-canal",
        title: "Single-Sitting Micro Root Canal",
        category: "Preventive & Hygiene",
        startingFee: "From ₹4,500",
        duration: "60 mins",
        comfortNote: "Topical numbing gel & buffered anaesthesia",
        summary:
          "Loupe-magnified rotary canal disinfection and bioceramic sealing designed to relieve toothache in one calm sitting.",
        includes: [
          "Digital apex locator precision",
          "RVG radiograph verification",
          "Complimentary crown fit scan",
        ],
        image: "/images/sterile-lab.jpg",
        imageAlt:
          "Pouch-sealed micro-endodontic instruments in a Class-B dental sterilisation alcove",
      },
      {
        id: "clear-aligners",
        title: "3D-Scanned Clear Aligners",
        category: "Cosmetic & Aligners",
        startingFee: "From ₹58,000",
        duration: "6 – 14 months",
        comfortNote: "Putty-free optical 3D scan in 4 minutes",
        summary:
          "Removable custom trays mapped with digital bite simulation so you can preview your aligned smile before tray one.",
        includes: [
          "3D smile simulation preview",
          "0% EMI from ₹4,850/month",
          "2 sets of post-treatment retainers",
        ],
        image: "/images/tech-scanner.jpg",
        imageAlt:
          "3D intraoral optical scanner beside a translucent custom clear aligner tray",
      },
      {
        id: "porcelain-veneers",
        title: "Minimal-Prep Ceramic Veneers",
        category: "Cosmetic & Aligners",
        startingFee: "From ₹9,500 / tooth",
        duration: "2 visits",
        comfortNote: "Enamel-preserving mock-up trial first",
        summary:
          "Hand-layered lithium disilicate veneers and shade-matched composite bonding crafted around natural facial harmony.",
        includes: [
          "Digital smile trial mock-up",
          "Stain-resistant German ceramic",
          "5-year clinical glaze warranty",
        ],
        image: "/images/tech-scanner.jpg",
        imageAlt:
          "Digital shade and optical scanning studio setup for minimal-prep ceramic veneers",
      },
      {
        id: "guided-implants",
        title: "3D-Guided Dental Implants",
        category: "Implants & Prosthetics",
        startingFee: "From ₹28,000",
        duration: "Keyhole 45 mins",
        comfortNote: "3D printed surgical stent—no wide incisions",
        summary:
          "CBCT-planned permanent tooth replacement using globally certified titanium fixtures and monolithic zirconia crowns.",
        includes: [
          "3D CBCT bone density mapping",
          "International implant passport",
          "Staged milestone billing",
        ],
        image: "/images/sterile-lab.jpg",
        imageAlt:
          "Sterile surgical suite preparation for 3D-guided titanium dental implants",
      },
      {
        id: "kids-dental-bay",
        title: "Paediatric Bay & Teen Braces",
        category: "Paediatric & Braces",
        startingFee: "From ₹900",
        duration: "30 – 45 mins",
        comfortNote: "Tell-Show-Do sensory intro & ceiling screens",
        summary:
          "Gentle first checkups, cavity-preventing sealants, and growth-guided ceramic braces tailored for growing smiles.",
        includes: [
          "Unhurried child familiarisation",
          "Complimentary brushing scorecard",
          "Self-ligating & ceramic braces",
        ],
        image: "/images/paediatric-bay.jpg",
        imageAlt:
          "Sensory-friendly kids dental studio bay with sea-glass teal chair and sunlit wall mural",
      },
    ] satisfies TreatmentItem[],
  },

  process: {
    heading: "How Your Visit Unfolds",
    subheading:
      "Four calm, predictable steps engineered to remove guesswork, dental anxiety, and hidden fees.",
    steps: [
      {
        step: "01",
        title: "3D Intraoral Scan",
        subtitle: "Zero putty impressions",
        description:
          "Your visit opens with a 4-minute optical 3D scan and high-definition intraoral photos so you see exactly what your specialist sees on screen.",
      },
      {
        step: "02",
        title: "Transparent INR Plan",
        subtitle: "Itemised & printed upfront",
        description:
          "We walk through material choices—such as standard vs monolithic zirconia—and hand you a written INR estimate with 0% EMI options before any care begins.",
      },
      {
        step: "03",
        title: "Painless Precision Care",
        subtitle: "Buffered & pouch-sterilised",
        description:
          "Every instrument pouch is unsealed chairside. Topical numbing gel, buffered micro-anaesthesia, and acoustic dampening keep each sitting unhurried and comfortable.",
      },
      {
        step: "04",
        title: "Guided Follow-Up",
        subtitle: "WhatsApp check-ins & retainers",
        description:
          "Receive digital aftercare notes on WhatsApp, complimentary 6-month recall reminders, and direct access to your treating MDS specialist.",
      },
    ] satisfies ProcessStep[],
  },

  doctors: {
    heading: "Meet Your MDS Specialists",
    subheading:
      "Four full-time post-graduate clinicians collaborating under one roof—so complex restorations, aligners, and kids care stay seamless.",
    list: [
      {
        id: "dr-ananya",
        initials: "AD",
        name: "Dr. Ananya Deshmukh",
        role: "Founder & Chief Prosthodontist",
        qualification: "MDS Prosthodontics & Implantology (Manipal)",
        dciNumber: "KSDC-14209-A",
        experience: "12+ Years · 2,400+ Implants & Crowns",
        languages: "English, Kannada, Marathi, Hindi",
        availability: "Mon – Sat · Morning & Evening",
        bio: "Trained in digital full-mouth rehabilitation and 3D-guided implantology, Dr. Ananya leads smile design and precision ceramic restorations with conservative enamel preservation.",
        specialties: [
          "3D-Guided Implants",
          "Porcelain Veneers",
          "Full-Mouth Rehab",
        ],
      },
      {
        id: "dr-karthik",
        initials: "KS",
        name: "Dr. Karthik Subramanian",
        role: "Lead Orthodontist & Aligner Specialist",
        qualification: "MDS Orthodontics & Dentofacial Orthopaedics",
        dciNumber: "KSDC-16841-A",
        experience: "10+ Years · Certified Diamond Aligner Provider",
        languages: "English, Tamil, Kannada, Hindi",
        availability: "Mon, Tue, Thu, Sat · Full Day",
        bio: "Specialises in adult clear aligners, ceramic self-ligating braces, and early airway-focused jaw guidance for teenagers without unnecessary extractions.",
        specialties: [
          "Clear Aligners",
          "Ceramic Braces",
          "Teen Jaw Guidance",
        ],
      },
      {
        id: "dr-meera",
        initials: "MN",
        name: "Dr. Meera Nair",
        role: "Paediatric & Preventive Dentist",
        qualification: "MDS Pedodontics & Preventive Dentistry",
        dciNumber: "KSDC-19312-A",
        experience: "9+ Years · Gentle Kids & Special-Needs Care",
        languages: "English, Malayalam, Kannada, Hindi",
        availability: "Tue – Sun · Morning & Evening",
        bio: "Known across Koramangala for turning anxious toddlers into curious helpers using calm Tell-Show-Do coaching, painless fluoride rituals, and cavity-saving sealants.",
        specialties: [
          "First Dental Visits",
          "Painless Sealants",
          "Kids Habit Counselling",
        ],
      },
      {
        id: "dr-rohan",
        initials: "RK",
        name: "Dr. Rohan Kulkarni",
        role: "Micro-Endodontist & Restorative Lead",
        qualification: "MDS Conservative Dentistry & Endodontics",
        dciNumber: "KSDC-20517-A",
        experience: "8+ Years · Single-Sitting Root Canals",
        languages: "English, Hindi, Kannada, Marathi",
        availability: "Mon, Wed, Fri, Sat · Extended Hours",
        bio: "Performs high-magnification root canals, re-treatments, and micro-layered tooth-coloured fillings designed to preserve natural teeth comfortably in one visit.",
        specialties: [
          "Single-Sitting RCT",
          "Micro-Re-Treatment",
          "Laser Gum Contouring",
        ],
      },
    ] satisfies DoctorProfile[],
  },

  gallery: {
    heading: "Inside the Koramangala Studio",
    subheading:
      "Explore our sunlit operatories, 3D optical scanning desk, Class-B sterilisation bay, and sensory-friendly kids wing.",
    items: [
      {
        id: "operatory-suite",
        title: "Operatory 01 · Morning Daylight Suite",
        suiteTag: "Acoustic Calm & Warm Wood",
        image: "/images/hero-clinic.jpg",
        imageAlt:
          "Sunlit dental operatory with sea-glass teal dental chair and warm fluted wood cabinetry",
        caption:
          "Noise-damped suites bathed in natural light to replace harsh hospital glare with restorative calm.",
      },
      {
        id: "optical-scanner",
        title: "iTero 5D Optical Scan & Aligner Desk",
        suiteTag: "20-Micron Digital Precision",
        image: "/images/tech-scanner.jpg",
        imageAlt:
          "3D intraoral dental scanner wand beside a translucent clear aligner tray on porcelain",
        caption:
          "Captures 6,000 frames per second for putty-free aligners, veneers, and CAD/CAM zirconia crowns.",
      },
      {
        id: "sterile-alcove",
        title: "7-Step Class-B Autoclave Alcove",
        suiteTag: "134°C Vacuum Sterilisation",
        image: "/images/sterile-lab.jpg",
        imageAlt:
          "Modern dental sterilisation alcove with Class-B autoclave unit and sealed instrument pouches",
        caption:
          "Every handpiece undergoes ultrasonic enzymatic cleansing, vacuum steam sterilisation, and UV pouch storage.",
      },
      {
        id: "paediatric-wing",
        title: "Happy Teeth Paediatric Studio",
        suiteTag: "Sensory-Friendly Kids Bay",
        image: "/images/paediatric-bay.jpg",
        imageAlt:
          "Cheerful sunlit kids dental bay with sea-glass teal chair and geometric ceramic wall mural",
        caption:
          "Designed for ages 2 to 16 with soft pastel ceramics, gentle acoustics, and unhurried Tell-Show-Do visits.",
      },
    ] satisfies GalleryItem[],
  },

  testimonials: {
    heading: "Patient Stories from Bengaluru",
    subheading:
      "Illustrative patient experiences reflecting our unhurried consultation flow, pain management, and transparent billing.",
    items: [
      {
        id: "story-1",
        patientName: "Shruti R.",
        neighbourhood: "HSR Layout",
        treatment: "3D Clear Aligners",
        visitContext: "9-month full-arch aligner journey",
        quote:
          "Seeing the 3D simulation of my lower crowding on screen during my very first consultation made the entire 9-month aligner plan easy to commit to—and the monthly EMI breakdown had zero hidden lab fees.",
      },
      {
        id: "story-2",
        patientName: "Arvind & Kabir (Age 6)",
        neighbourhood: "Koramangala 3rd Block",
        treatment: "Paediatric Preventive Care",
        visitContext: "First tear-free dental visit",
        quote:
          "My son refused to open his mouth at two other clinics. Dr. Meera spent ten minutes letting him count teeth on a model first. Two pit-and-fissure sealants done without a single tear.",
      },
      {
        id: "story-3",
        patientName: "Nandini M.",
        neighbourhood: "Indiranagar",
        treatment: "Single-Sitting RCT + Zirconia Crown",
        visitContext: "Same-evening emergency molar slot",
        quote:
          "I walked in with a throbbing molar at 6:30 PM after work. Dr. Rohan showed me the digital X-ray, completed the root canal in one hour, and scanned for my crown without messy putty.",
      },
      {
        id: "story-4",
        patientName: "Vikramaditya S.",
        neighbourhood: "Jayanagar",
        treatment: "3D-Guided Dental Implant",
        visitContext: "Keyhole lower premolar restoration",
        quote:
          "Dr. Ananya mapped the bone density on CBCT and used a 3D surgical stent. There were no stitches to worry about, recovery took two days, and every milestone invoice matched the day-one printout.",
      },
    ] satisfies CareStory[],
  },

  pricing: {
    heading: "Transparent INR Care Plans",
    subheading:
      "Switch between Individual and Family coverage to compare upfront clinical packages with zero surprise add-ons.",
    individualLabel: "Individual Care",
    familyLabel: "Family Plan (Up to 4)",
    plans: [
      {
        id: "preventive-plan",
        name: "Preventive Smile & Hygiene",
        tagline: "Routine 6-month protection against plaque, sensitivity, and early decay.",
        bookingTarget: "Smile Checkup & Ultrasonic Scaling",
        individual: {
          price: "₹2,400",
          cadence: "per year · 2 visits",
          emiNote: "UPI & card payable per visit",
          highlights: [
            "2 comprehensive MDS checkups & ultrasonic scaling",
            "Up to 4 digital RVG X-rays included",
            "15% priority savings on fillings & root canals",
            "Same-day toothache emergency slot priority",
          ],
        },
        family: {
          price: "₹6,900",
          cadence: "per year · up to 4 members",
          emiNote: "Save ₹2,700 vs individual checkups",
          highlights: [
            "8 preventive checkups & scaling sessions shared across family",
            "Includes 2 paediatric fluoride & brushing scorecards",
            "Digital RVG X-rays included for all members",
            "Dedicated weekend & evening family block booking",
          ],
        },
      },
      {
        id: "aligner-plan",
        name: "3D Clear Aligner Studio",
        tagline: "Putty-free optical scanning and custom removable trays mapped digitally.",
        featured: true,
        bookingTarget: "3D-Scanned Clear Aligners",
        individual: {
          price: "₹58,000",
          cadence: "complete arch package",
          emiNote: "0% EMI from ₹4,850 / month",
          highlights: [
            "iTero 5D optical scan & 3D outcome simulation",
            "Full custom tray series + refinement trays if needed",
            "Bi-monthly orthodontist check-ins & WhatsApp tracking",
            "2 sets of custom post-treatment retainers included",
          ],
        },
        family: {
          price: "₹1,04,000",
          cadence: "dual-member or parent + teen",
          emiNote: "0% EMI from ₹8,660 / month · Save ₹12,000",
          highlights: [
            "2 full clear aligner or teen ceramic braces journeys",
            "Shared 3D growth & bite review consultations",
            "4 sets of retainers & whitening touch-up kit",
            "Flexible 12-month zero-interest bank EMI",
          ],
        },
      },
      {
        id: "implant-plan",
        name: "Guided Implant & Zirconia",
        tagline: "Keyhole CBCT-guided permanent tooth restoration built for decades.",
        bookingTarget: "3D-Guided Dental Implants",
        individual: {
          price: "₹34,500",
          cadence: "complete fixture + zirconia crown",
          emiNote: "Staged in 2 milestones · 0% EMI",
          highlights: [
            "3D CBCT scan & computer-milled surgical stent",
            "Globally certified titanium implant fixture",
            "Monolithic CAD/CAM metal-free zirconia crown",
            "International implant passport & 10-year crown warranty",
          ],
        },
        family: {
          price: "₹64,000",
          cadence: "2 implants or multi-tooth bridge",
          emiNote: "Staged milestone billing · Save ₹5,000",
          highlights: [
            "Two 3D-guided implants for parents or dual-arch care",
            "Full CBCT diagnostics & optical crown impressions",
            "Complimentary post-op hygiene review at 3 & 6 months",
            "Corporate OPD reimbursement-ready itemised invoices",
          ],
        },
      },
    ] satisfies PricingPlan[],
  },

  faqs: {
    heading: "Patient Questions Answered",
    subheading:
      "Clear answers on comfort protocols, clear aligner timelines, transparent INR fees, and emergency scheduling.",
    items: [
      {
        id: "faq-1",
        question: "How do you ensure root canals and fillings are genuinely comfortable?",
        answer:
          "We begin with a berry-flavoured topical numbing gel before using buffered, body-temperature local anaesthesia with ultra-fine micro-needles. Most uncomplicated root canals finish in a single 60-minute sitting using rotary instruments under magnification, significantly reducing post-visit soreness.",
      },
      {
        id: "faq-2",
        question: "How long does a clear aligner treatment typically take?",
        answer:
          "Mild spacing or relapse cases often complete in 6 to 8 months, while comprehensive bite corrections take 10 to 14 months. During your first 3D optical scan, Dr. Karthik shows a stage-by-stage digital simulation with your projected tray count and exact INR package.",
      },
      {
        id: "faq-3",
        question: "Do you provide exact INR estimates before starting any procedure?",
        answer:
          "Yes, always. After your clinical checkup and any necessary RVG X-rays, you receive an itemised written INR treatment plan showing lab material tiers (such as standard vs monolithic zirconia) before we touch a tooth.",
      },
      {
        id: "faq-4",
        question: "Is 0% EMI or corporate insurance reimbursement supported?",
        answer:
          "We offer 3-to-12 month 0% interest EMI on clear aligners, guided implants, and multi-tooth rehabilitation via major Indian bank credit cards and UPI credit lines. We also issue GST-compliant, itemised OPD bills for corporate insurance claims.",
      },
      {
        id: "faq-5",
        question: "What age should my child have their first dental visit?",
        answer:
          "The Indian Society of Pedodontics recommends a gentle checkup by age 1 or within 6 months of the first tooth erupting. Our paediatric studio uses calm Tell-Show-Do visits so children build lifelong confidence with zero fear.",
      },
      {
        id: "faq-6",
        question: "Can I book an evening or Sunday appointment for a sudden toothache?",
        answer:
          "Yes. We stay open until 8:30 PM Monday through Saturday for working professionals and school-going children, and keep dedicated Sunday morning slots (10:00 AM – 1:00 PM) for urgent toothaches and follow-ups.",
      },
    ] satisfies FaqItem[],
  },

  appointment: {
    heading: "Book Your Visit or Walk In",
    subheading:
      "Choose your specialist, treatment or care plan, and Morning or Evening session. Submit to generate an instant visit pass and dispatch it to our Koramangala front desk on WhatsApp.",
    timeSlots: [
      "Morning (9:30 AM – 1:30 PM)",
      "Afternoon (2:30 PM – 4:30 PM)",
      "Evening (5:00 PM – 8:30 PM)",
    ],
    submitLabel: "Confirm & Generate Visit Pass",
    whatsappDispatchLabel: "Send Visit Pass on WhatsApp",
  },

  clinic: {
    addressLine1: "No. 42, 100 Feet Road, Near Sony World Signal",
    addressLine2: "Koramangala 4th Block, Bengaluru, Karnataka 560034",
    landmark: "Ground-floor wheelchair & stroller entrance · Opposite Blue Tokai",
    parking: "Free 2-wheeler & 4-car patient parking lane behind the studio",
    phoneDisplay: "+91 80 4128 9340",
    phoneHref: "tel:+918041289340",
    emergencyDisplay: "+91 98450 41289 (WhatsApp & Same-Day Toothache Line)",
    email: "care@kiransmilestudio.in",
    timings: [
      {
        days: "Mon – Sat · Morning",
        hours: "09:30 AM – 01:30 PM",
        note: "All 4 MDS Specialists",
      },
      {
        days: "Mon – Sat · Evening",
        hours: "04:00 PM – 08:30 PM",
        note: "After-Work & School Hours",
      },
      {
        days: "Sunday",
        hours: "10:00 AM – 01:00 PM",
        note: "Prior Booking & Emergencies",
      },
    ] satisfies ClinicTiming[],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Koramangala+4th+Block+Bengaluru+560034&output=embed",
    mapDirectionsUrl:
      "https://maps.google.com/?q=Koramangala+4th+Block+Bengaluru+560034",
  },

  whatsapp: {
    number: "919845041289",
    defaultMessage:
      "Namaste Kiran Smile Studio! I would like to book a dental appointment in Koramangala.",
    buttonLabel: "WhatsApp Clinic",
  },

  footer: {
    summary:
      "Editorial multi-specialty dental studio in Koramangala combining MDS specialist expertise, transparent INR care plans, and calm hospitality.",
    disclaimer:
      "Sample template clinic data & indicative INR tariffs. Replace details in site.config.ts before publishing.",
    copyright: "© 2026 Kiran Smile Studio. All rights reserved.",
  },
};
