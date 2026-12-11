export type AccentKey = "teal" | "coral" | "amber" | "cobalt";

export interface ThemePalette {
  canvas: string;
  surface: string;
  card: string;
  ink: string;
  muted: string;
  border: string;
  teal: string;
  coral: string;
  amber: string;
  cobalt: string;
}

export interface TreatmentItem {
  id: string;
  code: string;
  title: string;
  category:
    | "Preventive & Hygiene"
    | "Cosmetic & Aligners"
    | "Implants & Prosthetics"
    | "Paediatric & Braces";
  accent: AccentKey;
  priceRange: string;
  duration: string;
  painlessNote: string;
  summary: string;
  includes: string[];
}

export interface StandardBlock {
  id: string;
  accent: AccentKey;
  badge: string;
  metric: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  qualification: string;
  dciNumber: string;
  experience: string;
  languages: string;
  availability: string;
  accent: AccentKey;
  bio: string;
  specialties: string[];
  avatar: string;
  avatarAlt: string;
}

export interface CareStory {
  id: string;
  patientName: string;
  neighbourhood: string;
  treatment: string;
  accent: AccentKey;
  quote: string;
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
  accent: AccentKey;
}

export const siteConfig = {
  seo: {
    title: "Kiran Smile Studio | Multi-Specialty Dental & Implant Clinic, Bengaluru",
    description:
      "Modern, colourful multi-specialty dental clinic in Koramangala, Bengaluru. MDS specialists, transparent INR pricing, 3D digital scanning, paediatric bay, and instant WhatsApp booking.",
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
    lightLabel: "Morning Clinic",
    darkLabel: "Evening Clinic",
    light: {
      canvas: "#FBF9F5",
      surface: "#F2EFE8",
      card: "#FFFFFF",
      ink: "#141B2D",
      muted: "#4A5568",
      border: "#DFD9CE",
      teal: "#0D9488",
      coral: "#E85D4A",
      amber: "#D97706",
      cobalt: "#3B5BDB",
    } satisfies ThemePalette,
    dark: {
      canvas: "#0D131F",
      surface: "#151E2E",
      card: "#1C273B",
      ink: "#F4F6FA",
      muted: "#9FB0C7",
      border: "#29354B",
      teal: "#2DD4BF",
      coral: "#FB7185",
      amber: "#FBBF24",
      cobalt: "#60A5FA",
    } satisfies ThemePalette,
  },

  brand: {
    name: "Kiran Smile Studio",
    shortName: "Kiran Dental",
    tagline: "Multi-Specialty Dental & Implant Clinic",
    editionLabel: "Koramangala 4th Block · Est. 2016",
    city: "Bengaluru, Karnataka",
    registrationNote: "KSDC Reg. A-18420 · Class-B Sterile Practice",
  },

  nav: {
    links: [
      { label: "Treatments", href: "#treatments" },
      { label: "Standards", href: "#standards" },
      { label: "Doctors", href: "#doctors" },
      { label: "Stories & FAQ", href: "#stories" },
      { label: "Timings & Map", href: "#appointment" },
    ],
    ctaLabel: "Book Visit",
    ctaHref: "#appointment",
  },

  hero: {
    kicker: "Issue 08 · Multi-Specialty Care · Koramangala, Bengaluru",
    headlineStart: "Gentle, colourful",
    headlineAccent: "modern dentistry",
    headlineEnd: "built for Indian families.",
    subheadline:
      "From sensory-friendly kids checkups and 3D-guided implants to clear aligners—written INR estimates, Class-B autoclave hygiene, and evening hours till 8:30 PM.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Explore INR Fee Guide",
    image: "/images/hero-clinic.jpg",
    imageAlt:
      "Sunlit Kiran Smile Studio operatory featuring a sea-glass teal dental chair, fluted teak cabinetry, and Jaipur ceramic planters",
    captionTag: "Operatory 01 · Morning Daylight",
    captionText:
      "iTero 5D digital impressions & computer-assisted painless anaesthesia across four private suites.",
    tickerItems: [
      { label: "Mon–Sat", value: "9:30 AM – 8:30 PM", accent: "teal" as AccentKey },
      { label: "Sterilization", value: "7-Step Class-B Autoclave", accent: "coral" as AccentKey },
      { label: "Payment", value: "UPI, Cards & 0% Dental EMI", accent: "amber" as AccentKey },
      { label: "Emergencies", value: "Same-Day Toothache Slots", accent: "cobalt" as AccentKey },
    ],
  },

  treatments: {
    sectionIndex: "01",
    heading: "Treatments & Transparent INR Ledger",
    subheading:
      "Every first visit includes a 20-minute intraoral camera tour and an itemised INR treatment plan—never surprise chairside add-ons.",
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
        code: "01",
        title: "Comprehensive Smile Checkup & Ultrasonic Scaling",
        category: "Preventive & Hygiene",
        accent: "teal",
        priceRange: "₹1,200 – ₹1,800",
        duration: "35 mins",
        painlessNote: "Warm-water Piezo tip for zero sensitivity",
        summary:
          "Full-mouth digital screening, intraoral HD walkthrough, ultrasonic tartar removal, and stain polishing.",
        includes: [
          "2 digital X-rays if indicated",
          "Enamel fluoride varnish option",
          "Written home-care kit guide",
        ],
      },
      {
        id: "micro-root-canal",
        code: "02",
        title: "Single-Sitting Micro-Endodontic Root Canal",
        category: "Preventive & Hygiene",
        accent: "coral",
        priceRange: "₹4,500 – ₹7,500",
        duration: "60 mins",
        painlessNote: "Topical gel + buffered micro-needle anaesthesia",
        summary:
          "Loupe-magnified rotary canal disinfection and biocompatible bioceramic sealing in one calm sitting.",
        includes: [
          "Digital apex locator precision",
          "RVG radiograph verification",
          "Follow-up crown scan included",
        ],
      },
      {
        id: "clear-aligners",
        code: "03",
        title: "3D-Scanned Clear Aligners (Full Arch Plan)",
        category: "Cosmetic & Aligners",
        accent: "cobalt",
        priceRange: "₹58,000 – ₹1,35,000",
        duration: "6 – 14 months",
        painlessNote: "Putty-free optical 3D scan in 4 minutes",
        summary:
          "Custom removable transparent trays mapped with digital bite simulation before your first tray arrives.",
        includes: [
          "3D ClinCheck preview video",
          "0% EMI from ₹4,850/month",
          "2 sets of post-treatment retainers",
        ],
      },
      {
        id: "porcelain-veneers",
        code: "04",
        title: "Minimal-Prep Ceramic Veneers & Composite Bonding",
        category: "Cosmetic & Aligners",
        accent: "amber",
        priceRange: "₹9,500 – ₹18,000 / tooth",
        duration: "2 visits",
        painlessNote: "Enamel-preserving mock-up trial before bonding",
        summary:
          "Hand-layered lithium disilicate veneers and shade-matched bonding designed around natural Indian skin undertones.",
        includes: [
          "Digital smile trial mock-up",
          "Stain-resistant German ceramic",
          "5-year clinical glaze warranty",
        ],
      },
      {
        id: "laser-whitening",
        code: "05",
        title: "In-Clinic Enamel Brightening (LED Desensitising)",
        category: "Cosmetic & Aligners",
        accent: "teal",
        priceRange: "₹8,500 – ₹11,500",
        duration: "50 mins",
        painlessNote: "pH-neutral gel with potassium nitrate shield",
        summary:
          "Safe 3-to-5 shade lift ideal before weddings or milestone portraits without harsh acid etching.",
        includes: [
          "Gum barrier protection",
          "Post-care remineralising serum",
          "Tea & coffee stain briefing",
        ],
      },
      {
        id: "guided-implants",
        code: "06",
        title: "3D-Guided Titanium & Zirconia Dental Implants",
        category: "Implants & Prosthetics",
        accent: "coral",
        priceRange: "₹28,000 – ₹46,000",
        duration: "Keyhole 45 mins",
        painlessNote: "3D printed surgical stent—no wide incisions",
        summary:
          "CBCT-planned permanent tooth replacement using globally certified titanium fixtures and custom-milled zirconia crowns.",
        includes: [
          "3D CBCT bone density mapping",
          "International implant passport",
          "Staged payment milestones",
        ],
      },
      {
        id: "zirconia-crown",
        code: "07",
        title: "Metal-Free Monolithic Zirconia Crown",
        category: "Implants & Prosthetics",
        accent: "amber",
        priceRange: "₹8,500 – ₹14,000",
        duration: "2 visits (5 days)",
        painlessNote: "Optical impression—zero gagging trays",
        summary:
          "High-strength, translucent tooth-coloured cap that eliminates dark gumline shadows and fits to 25 microns.",
        includes: [
          "CAD/CAM digital margin fit",
          "Temporary protective cap",
          "10-year fracture replacement card",
        ],
      },
      {
        id: "kids-dental-bay",
        code: "08",
        title: "Happy Teeth Kids Checkup, Sealants & Ceramic Braces",
        category: "Paediatric & Braces",
        accent: "cobalt",
        priceRange: "₹900 – ₹34,000",
        duration: "30 – 45 mins",
        painlessNote: "Tell-Show-Do sensory intro & ceiling cartoons",
        summary:
          "Cavity-preventing pit & fissure sealants, painless silver diamine care, and teen growth-guided orthodontics.",
        includes: [
          "No-rush paediatric familiarisation",
          "Complimentary brushing scorecard",
          "Tooth-coloured & self-ligating braces",
        ],
      },
    ] satisfies TreatmentItem[],
  },

  standards: {
    sectionIndex: "02",
    heading: "Clinical Craft, Without the Cold Hospital Feel",
    subheading:
      "We traded clinical glare and antiseptic smell for acoustic calm, warm ceramic tones, and transparent infection-control logs.",
    items: [
      {
        id: "digital-scan",
        accent: "teal",
        badge: "3D Precision",
        metric: "20-Micron Fit",
        title: "iTero 5D Optical Scanning & Low-Dose CBCT",
        description:
          "Say goodbye to messy alginate moulds. Our optical camera captures 6,000 frames per second so aligners, crowns, and implant guides snap cleanly into place on the very first try.",
        image: "/images/tech-scanner.jpg",
        imageAlt:
          "3D intraoral dental scanner wand beside a translucent clear aligner tray on warm cream porcelain",
      },
      {
        id: "sterilization",
        accent: "coral",
        badge: "Infection Control",
        metric: "134°C Class-B",
        title: "7-Step Pouch-Sealed Autoclave Protocol",
        description:
          "Every handpiece and diagnostic mirror runs through ultrasonic enzymatic wash, vacuum Class-B steam sterilization, and UV storage—unsealed right in front of you.",
        image: "/images/sterile-lab.jpg",
        imageAlt:
          "Modern dental sterilization alcove with warm oak countertops, Class-B autoclave unit, and colour-coded sterile pouches",
      },
      {
        id: "paediatric-bay",
        accent: "cobalt",
        badge: "Paediatric Wing",
        metric: "Ages 2 – 16",
        title: "Colourful Sensory-Friendly Kids Operatory",
        description:
          "Designed with soft pastel ceramic murals, noise-damped handpieces, and Dr. Meera's unhurried Tell-Show-Do visits so children actually look forward to their six-month checkup.",
        image: "/images/paediatric-bay.jpg",
        imageAlt:
          "Cheerful sunlit kids dental studio bay with a pastel sea-glass teal chair and geometric Jaipur ceramic wall mural",
      },
      {
        id: "transparent-billing",
        accent: "amber",
        badge: "Zero Surprises",
        metric: "Written INR Plan",
        title: "Itemised Estimates & 0% EMI Desk",
        description:
          "Receive a printed and WhatsApp-shared INR breakdown covering every X-ray, lab tier, and follow-up visit before treatment starts—with instant UPI and card EMI support.",
        image: "/images/smile-craft.svg",
        imageAlt:
          "Illustrated ceramic shade guide and printed INR treatment plan card with sea-glass and amber accents",
      },
    ] satisfies StandardBlock[],
  },

  doctors: {
    sectionIndex: "03",
    heading: "Meet Your MDS Specialists",
    subheading:
      "Four full-time post-graduate specialists collaborating in one studio—so complex smile makeovers, root canals, and implants never need outside referrals.",
    list: [
      {
        id: "dr-ananya",
        name: "Dr. Ananya Deshmukh",
        role: "Founder & Chief Prosthodontist",
        qualification: "MDS Prosthodontics & Implantology (Manipal)",
        dciNumber: "KSDC-14209-A",
        experience: "12+ Years · 2,400+ Implants & Crowns",
        languages: "English, Kannada, Marathi, Hindi",
        availability: "Mon – Sat · Morning & Evening",
        accent: "teal",
        bio: "Trained in digital full-mouth rehabilitation and 3D-guided implantology, Dr. Ananya leads smile design and precision ceramic restorations with an emphasis on conservative enamel preservation.",
        specialties: [
          "3D-Guided Implants",
          "Porcelain Veneers",
          "Full-Mouth Rehab",
        ],
        avatar: "/images/doctor-ananya.svg",
        avatarAlt:
          "Editorial portrait illustration of Dr. Ananya Deshmukh in a sea-glass teal clinical coat",
      },
      {
        id: "dr-karthik",
        name: "Dr. Karthik Subramanian",
        role: "Lead Orthodontist & Aligner Specialist",
        qualification: "MDS Orthodontics & Dentofacial Orthopaedics",
        dciNumber: "KSDC-16841-A",
        experience: "10+ Years · Certified Diamond Aligner Provider",
        languages: "English, Tamil, Kannada, Hindi",
        availability: "Mon, Tue, Thu, Sat · Full Day",
        accent: "cobalt",
        bio: "Specialises in adult clear aligners, ceramic self-ligating braces, and early airway-focused jaw guidance for teenagers without unnecessary extractions.",
        specialties: [
          "Clear Aligners",
          "Ceramic Braces",
          "Teen Jaw Guidance",
        ],
        avatar: "/images/doctor-karthik.svg",
        avatarAlt:
          "Editorial portrait illustration of Dr. Karthik Subramanian in a cobalt ceramic jacket",
      },
      {
        id: "dr-meera",
        name: "Dr. Meera Nair",
        role: "Paediatric & Preventive Dentist",
        qualification: "MDS Pedodontics & Preventive Dentistry",
        dciNumber: "KSDC-19312-A",
        experience: "9+ Years · Gentle Kids & Special-Needs Care",
        languages: "English, Malayalam, Kannada, Hindi",
        availability: "Tue – Sun · Morning & Evening",
        accent: "coral",
        bio: "Known across Koramangala for turning anxious toddlers into curious helpers using calm Tell-Show-Do coaching, painless fluoride rituals, and colourful tooth-saving care.",
        specialties: [
          "First Dental Visits",
          "Painless Sealants",
          "Kids Habit Counselling",
        ],
        avatar: "/images/doctor-meera.svg",
        avatarAlt:
          "Editorial portrait illustration of Dr. Meera Nair in a warm coral clinic scrub",
      },
      {
        id: "dr-rohan",
        name: "Dr. Rohan Kulkarni",
        role: "Micro-Endodontist & Restorative Lead",
        qualification: "MDS Conservative Dentistry & Endodontics",
        dciNumber: "KSDC-20517-A",
        experience: "8+ Years · Single-Sitting Root Canals",
        languages: "English, Hindi, Kannada, Marathi",
        availability: "Mon, Wed, Fri, Sat · Extended Hours",
        accent: "amber",
        bio: "Performs high-magnification root canals, re-treatments, and micro-layered tooth-coloured fillings designed to save natural teeth comfortably in a single visit.",
        specialties: [
          "Single-Sitting RCT",
          "Micro-Re-Treatment",
          "Laser Gum Contouring",
        ],
        avatar: "/images/doctor-rohan.svg",
        avatarAlt:
          "Editorial portrait illustration of Dr. Rohan Kulkarni with amber clinical eyewear",
      },
    ] satisfies DoctorProfile[],
  },

  storiesAndFaq: {
    sectionIndex: "04",
    storiesHeading: "Sample Patient Care Notes",
    storiesSubheading:
      "Illustrative patient experiences reflecting the studio's consultation flow and follow-up style.",
    stories: [
      {
        id: "story-1",
        patientName: "Shruti R.",
        neighbourhood: "HSR Layout",
        treatment: "Clear Aligners",
        accent: "cobalt",
        quote:
          "Seeing the 3D simulation of my lower crowding on screen during my very first consultation made the entire 9-month aligner plan easy to commit to—and the monthly EMI breakdown had zero hidden lab fees.",
      },
      {
        id: "story-2",
        patientName: "Arvind & Kabir (Age 6)",
        neighbourhood: "Koramangala 3rd Block",
        treatment: "Paediatric Preventive Care",
        accent: "coral",
        quote:
          "My son refused to open his mouth at two other clinics. Dr. Meera spent ten minutes letting him count teeth on a toy dinosaur first. Two sealants done without a single tear.",
      },
      {
        id: "story-3",
        patientName: "Nandini M.",
        neighbourhood: "Indiranagar",
        treatment: "Single-Sitting Root Canal + Zirconia Crown",
        accent: "teal",
        quote:
          "I walked in with a throbbing molar at 6:30 PM after work. Dr. Rohan showed me the digital X-ray, completed the root canal in one hour, and scanned for my crown without messy putty.",
      },
    ] satisfies CareStory[],

    faqHeading: "Patient Questions Answered",
    faqs: [
      {
        id: "faq-1",
        question: "Are root canals really painless and completed in one sitting?",
        answer:
          "Most uncomplicated root canals are completed in a single 60-minute appointment. We apply numbing topical gel before buffered local anaesthesia, and use rotary nickel-titanium instruments under magnification so there is minimal post-visit soreness.",
      },
      {
        id: "faq-2",
        question: "Do you share exact INR pricing before starting treatment?",
        answer:
          "Yes. After your checkup and any required digital X-rays, you receive an itemised written INR estimate with material options (for instance, standard vs monolithic zirconia crowns) before we begin any procedure.",
      },
      {
        id: "faq-3",
        question: "Is 0% EMI or cashless insurance available?",
        answer:
          "We offer 3-to-12 month 0% interest EMI on clear aligners, dental implants, and smile rehabilitation via major Indian bank cards and UPI credit lines, plus itemised bills formatted for corporate OPD reimbursement.",
      },
      {
        id: "faq-4",
        question: "What age should my child have their first dental checkup?",
        answer:
          "The Indian Society of Pedodontics recommends a first gentle visit by age 1 or within 6 months of the first tooth erupting. Our colourful Kids Bay focuses on familiarity, brushing games, and cavity prevention.",
      },
      {
        id: "faq-5",
        question: "Can I book an evening or Sunday slot for dental emergencies?",
        answer:
          "Yes. We stay open until 8:30 PM Monday through Saturday for working professionals and school-going kids, and reserve Sunday morning hours (10:00 AM – 1:00 PM) for urgent toothaches and scheduled follow-ups.",
      },
    ] satisfies FaqItem[],
  },

  appointment: {
    sectionIndex: "05",
    heading: "Book Your Visit or Walk In",
    subheading:
      "Pick a specialist, treatment, and Morning or Evening clinic session. Generate your instant visit pass and send it directly to our Koramangala front desk on WhatsApp.",
    timeSlots: [
      "Morning (9:30 AM – 1:30 PM)",
      "Afternoon (2:30 PM – 4:30 PM)",
      "Evening (5:00 PM – 8:30 PM)",
    ],
    submitLabel: "Generate Visit Pass",
    whatsappDispatchLabel: "Send Confirmation on WhatsApp",
  },

  clinic: {
    addressLine1: "No. 42, 100 Feet Road, Near Sony World Signal",
    addressLine2: "Koramangala 4th Block, Bengaluru, Karnataka 560034",
    landmark: "Ground-floor wheelchair & stroller entrance · Opposite Blue Tokai",
    parking: "Free 2-wheeler & 4-car patient parking lane behind the studio",
    phoneDisplay: "+91 80 4128 9340",
    phoneHref: "tel:+918041289340",
    emergencyDisplay: "+91 98450 41289 (WhatsApp & Toothache Line)",
    email: "care@kiransmilestudio.in",
    timings: [
      {
        days: "Mon – Sat · Morning",
        hours: "09:30 AM – 01:30 PM",
        note: "All 4 MDS Specialists",
        accent: "teal",
      },
      {
        days: "Mon – Sat · Evening",
        hours: "04:00 PM – 08:30 PM",
        note: "After-Work & School Hours",
        accent: "coral",
      },
      {
        days: "Sunday",
        hours: "10:00 AM – 01:00 PM",
        note: "Prior Booking & Emergencies",
        accent: "amber",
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
      "Bright, patient-first dental studio in Koramangala combining MDS specialist expertise, transparent INR fee guides, and warm hospitality.",
    disclaimer:
      "Sample template clinic data & indicative INR tariffs. Replace details in site.config.ts before publishing your clinic website.",
    copyright: "© 2026 Kiran Smile Studio. All rights reserved.",
  },
};
