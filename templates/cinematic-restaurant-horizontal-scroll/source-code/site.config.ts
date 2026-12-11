export interface HorizontalChapter {
  number: string;
  title: string;
  line1: string;
  line2: string;
  image: string;
  imageAlt: string;
}

export interface DishItem {
  id: string;
  name: string;
  course: string;
  description: string;
  priceRs: number;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    subtitle: string;
    city: string;
    since: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
    keywords: string[];
  };
  hero: {
    locationLabel: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    image: string;
    imageAlt: string;
  };
  marquee: {
    phrase: string;
  };
  horizontalStory: {
    eyebrow: string;
    heading: string;
    chapters: HorizontalChapter[];
  };
  signatureMenu: {
    eyebrow: string;
    heading: string;
    subheading: string;
    dishes: DishItem[];
  };
  chefStory: {
    eyebrow: string;
    heading: string;
    chefName: string;
    chefTitle: string;
    quote: string;
    paragraphs: string[];
    signatureNote: string;
    image: string;
    imageAlt: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    photos: GalleryPhoto[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    timingsLabel: string;
    timingsValue: string;
    addressLine1: string;
    addressLine2: string;
    cityPin: string;
    // Replace the placeholder phone and WhatsApp numbers below with your own restaurant number before publishing.
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    timeSlots: string[];
    guestOptions: string[];
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
    socials: { label: string; href: string }[];
  };
}

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ember-fire-kitchen.vercel.app"
).replace(/\/+$/, "");

export const siteConfig: SiteConfig = {
  brand: {
    name: "EMBER — Cinematic Fire Kitchen",
    shortName: "EMBER",
    subtitle: "Cinematic Fire Kitchen",
    city: "Coimbatore",
    since: "Since 2012",
  },
  seo: {
    title: "EMBER — Cinematic Fire Kitchen | Wood-Fired Dining in Coimbatore",
    description:
      "Dark, moody wood-fired gastronomy in Race Course, Coimbatore. Open-hearth meats, slow-smoked Kongunadu spices, seasonal harvests, and chef-led tasting dinners.",
    siteUrl: resolvedSiteUrl,
    ogImage:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    keywords: [
      "ember coimbatore restaurant",
      "wood fired kitchen coimbatore",
      "fine dining race course coimbatore",
      "smoked grill restaurant india",
    ],
  },
  hero: {
    locationLabel: "Race Course Road · Coimbatore · Open 12pm–11pm",
    headline: "FIRE. SMOKE. SOUL.",
    subheadline:
      "An intimate wood-fired dining room where wild tamarind embers, dry-aged cuts, and Nilgiri botanicals meet slow evening theater.",
    ctaLabel: "Reserve a Table",
    ctaHref: "#reserve",
    secondaryCtaLabel: "Explore the Menu",
    secondaryCtaHref: "#menu",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1800&q=80",
    imageAlt: "Wood-fired dishes and open embers at EMBER Kitchen Coimbatore",
  },
  marquee: {
    phrase: "Wood Fire • Slow Cooked • Since 2012 •",
  },
  horizontalStory: {
    eyebrow: "The Four Elements",
    heading: "From living flame to the midnight table",
    chapters: [
      {
        number: "01",
        title: "Fire",
        line1: "Seasoned tamarind and jackfruit logs burn down to 480°C white-hot coals.",
        line2: "Every sear locks in natural juices with zero gas or induction shortcuts.",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Open fire grilled ribs glowing over dark hearth",
      },
      {
        number: "02",
        title: "Smoke",
        line1: "Cinnamon bark, Malabar black pepper, and curry leaf smoke perfume the cuts.",
        line2: "Low-and-slow brick chambers coax deep marrow richness over ten hours.",
        image:
          "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Smoked prime cut resting on dark slate board",
      },
      {
        number: "03",
        title: "Harvest",
        line1: "Heirloom Pollachi coconuts, wild Nilgiri mushrooms, and coastal catch daily.",
        line2: "Each morning’s farm crate shapes the evening glaze and charred greens.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Seasonal harvest ingredients and roasted plates on dark table",
      },
      {
        number: "04",
        title: "Table",
        line1: "Hand-thrown black pottery, amber candlelight, and vinyl jazz after dusk.",
        line2: "An unhurried dining room built for long pours and shared embers.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Dark moody candlelit dining room at EMBER",
      },
    ],
  },
  signatureMenu: {
    eyebrow: "From the Hearth",
    heading: "Signature Fire Plates",
    subheading:
      "Six signature creations shaped by white-hot charcoal, slow smoke, and southern Indian terroir.",
    dishes: [
      {
        id: "tamarind-ribeye",
        name: "Tamarind-Glazed Cast Iron Ribeye",
        course: "Hearth Cut",
        description:
          "28-day dry-aged cut seared over jackfruit embers, finished with roasted garlic marrow butter and smoked flaky salt.",
        priceRs: 2450,
        image:
          "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Cast iron seared ribeye with charred herbs",
      },
      {
        id: "rameswaram-reef-cod",
        name: "Charred Rameswaram Reef Cod",
        course: "Coastal Ember",
        description:
          "Banana-leaf roasted reef fillet with fermented toddy reduction, burnt curry leaf oil, and pickled shallots.",
        priceRs: 1680,
        image:
          "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Ember grilled fish fillet with dark glaze",
      },
      {
        id: "smoked-nilgiri-salmon",
        name: "Alder-Smoked Herb Salmon",
        course: "Cold & Warm Smoke",
        description:
          "Crisp skin kissed by alder smoke over crushed fennel cream, blistered heirloom tomatoes, and micro sorrel.",
        priceRs: 1890,
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Smoked salmon plate with roasted botanicals",
      },
      {
        id: "ash-roasted-tagliolini",
        name: "Black Garlic & Coal Tagliolini",
        course: "Handmade Grain",
        description:
          "Hand-rolled saffron dough tossed in ember-roasted black garlic emulsion, wild oyster mushrooms, and aged parmesan.",
        priceRs: 1180,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3d5d6281298?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Artisanal pasta tossed in rich roasted sauce",
      },
      {
        id: "charred-pollachi-harvest",
        name: "Ember-Charred Pollachi Harvest Bowl",
        course: "Garden Fire",
        description:
          "Flame-blistered heirloom greens, smoked paneer crumble, toasted pumpkin seeds, and cold-pressed sesame vinaigrette.",
        priceRs: 920,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Flame charred seasonal greens bowl",
      },
      {
        id: "burnt-jaggery-tart",
        name: "Burnt Jaggery & Smoked Cacao",
        course: "Midnight Sweet",
        description:
          "70% dark Idukki chocolate ganache smoked under a glass cloche with salted palm jaggery caramel and espresso ash.",
        priceRs: 690,
        image:
          "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Dark chocolate smoked dessert presentation",
      },
    ],
  },
  chefStory: {
    eyebrow: "The Hearth Master",
    heading: "Cooking by sound, scent, and ash.",
    chefName: "Chef Vikramaditya Natarajan",
    chefTitle: "Chef-Patron · Wood Fire Architect",
    quote:
      "A gas dial gives you numbers. Hardwood gives you memory—every crackle tells you when the meat is ready to rest.",
    paragraphs: [
      "Born in Coimbatore and trained across open-fire kitchens in Kyoto and Basque Country, Chef Vikramaditya returned home in 2012 to build EMBER around a single custom-forged brick hearth.",
      "Rather than masking local produce beneath heavy sauces, his kitchen pairs Pollachi wood charcoal, Nilgiri wild herbs, and overnight dry-aging rooms to let smoke act as the quietest seasoning on the plate.",
    ],
    signatureNote: "12 Years of Open-Hearth Craft · Race Course Road",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Chef Vikramaditya working over open flames in the dark kitchen",
  },
  gallery: {
    eyebrow: "Inside the Dining Room",
    heading: "After Dusk at EMBER",
    photos: [
      {
        id: "g1",
        caption: "Chef’s Counter Plating",
        image:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Fine dining plate served on dark table",
      },
      {
        id: "g2",
        caption: "Warm Amber Booths",
        image:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Warm dimly lit dining booths with pendant lamps",
      },
      {
        id: "g3",
        caption: "Dry-Aged Reserve Cuts",
        image:
          "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Charred dry-aged steak sliced on stone",
      },
      {
        id: "g4",
        caption: "Open Charcoal Pass",
        image:
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Grilled skewers and dishes over glowing embers",
      },
    ],
  },
  contact: {
    eyebrow: "Table Reservations",
    heading: "Pull up a chair by the embers",
    subheading:
      "Intimate tables, chef’s hearth counter seating, and private cellar dining in Race Course, Coimbatore.",
    timingsLabel: "Daily Service",
    timingsValue: "12:00 PM – 11:00 PM (12pm–11pm)",
    addressLine1: "42, Thomas Park, Race Course Road",
    addressLine2: "Near Cosmopolitan Club",
    cityPin: "Coimbatore, Tamil Nadu 641018",
    // Replace the placeholder phone and WhatsApp numbers below with your own restaurant number before publishing.
    phoneDisplay: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    email: "reservations@emberkitchen.example",
    whatsappNumber: "910000000000",
    whatsappDefaultMessage:
      "Hello EMBER Coimbatore! I would like to reserve a table.",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Race+Course+Road+Coimbatore&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Race+Course+Road+Coimbatore",
    timeSlots: ["12:30 PM", "2:00 PM", "7:00 PM", "8:30 PM", "9:45 PM"],
    guestOptions: ["2 Guests", "4 Guests", "6 Guests", "Chef's Counter"],
  },
  footer: {
    tagline: "Wood Fire • Slow Cooked • Since 2012 • Race Course, Coimbatore",
    copyrightOwner: "EMBER — Cinematic Fire Kitchen",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      // Replace with your own WhatsApp number in international format (no + or spaces)
      { label: "WhatsApp Concierge", href: "https://wa.me/910000000000" },
      {
        label: "Google Maps",
        href: "https://www.google.com/maps/search/?api=1&query=Race+Course+Road+Coimbatore",
      },
    ],
  },
};
