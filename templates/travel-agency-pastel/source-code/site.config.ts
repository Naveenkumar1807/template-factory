/**
 * Nila Trails — Travel Agency Template Configuration
 *
 * Edit ONLY this file (`site.config.ts`) and replace images in `public/images/`
 * to customise all text, colours, destinations, tour packages, itineraries,
 * pricing, WhatsApp details, Google Maps embed, and SEO tags.
 */

export type PastelTone = "rose" | "mint" | "sky" | "butter" | "lavender";

export interface DestinationItem {
  id: string;
  name: string;
  state: string;
  region: "Himalayas" | "Coast & Backwaters" | "Heritage & Desert" | "Northeast & Hills";
  tagline: string;
  description: string;
  bestSeason: string;
  elevationOrClimate: string;
  durationLabel: string;
  startingPriceInr: number;
  image: string;
  imageAlt: string;
  tone: PastelTone;
  featured?: boolean;
  highlights: string[];
  linkedPackageId: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  route: string;
  stay: string;
  meals: string;
  summary: string;
  highlights: string[];
}

export interface TourPackage {
  id: string;
  code: string;
  name: string;
  destination: string;
  duration: string;
  nights: number;
  days: number;
  pricePerPersonInr: number;
  originalPriceInr?: number;
  groupSize: string;
  pace: "Slow & Reflective" | "Balanced Explorer" | "High-Altitude Scenic";
  bestMonths: string;
  tone: PastelTone;
  image: string;
  imageAlt: string;
  summary: string;
  waypoints: string[];
  inclusions: string[];
  exclusions: string[];
  stayNote: string;
  itinerary: ItineraryDay[];
}

export interface TravelStyleTile {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  tone: PastelTone;
  detail: string;
  span?: "wide" | "normal";
}

export interface TravellerStory {
  id: string;
  quote: string;
  author: string;
  city: string;
  tripTaken: string;
  month: string;
  tone: PastelTone;
}

export const siteConfig = {
  brand: {
    name: "Nila Trails",
    tagline: "Slow Journeys & Curated Indian Escapes",
    monogram: "NT",
    coordinatesLabel: "18.5362° N · 73.8940° E — PUNE STUDIO",
    established: "Est. 2019 · Koregaon Park, Pune",
    licenseNote: "Sample itineraries, homestay names, and INR fares are illustrative placeholders editable in site.config.ts.",
  },

  seo: {
    title: "Nila Trails — Boutique Indian Travel Agency & Curated Slow Journeys",
    description:
      "Handcrafted small-group and private Indian itineraries across Spiti, Kerala Backwaters, Rajasthan, and Meghalaya. Transparent INR pricing and dedicated WhatsApp trip concierge.",
    keywords: [
      "boutique travel agency India",
      "Spiti Valley tour package",
      "Kerala backwaters itinerary",
      "Rajasthan heritage slow travel",
      "Meghalaya curated trips",
      "Pune travel studio",
    ],
    siteUrl: "https://nilatrails.example.in",
    locale: "en_IN",
  },

  /**
   * Colour tokens for Light Mode ("Morning Postcard") and Dark Mode ("Twilight Train").
   * Mapped to CSS custom properties in ThemeProvider & globals.css.
   */
  colors: {
    light: {
      bg: "#FAF7F2",
      surface: "#F2ECE4",
      card: "#FFFFFF",
      ink: "#1E242B",
      muted: "#5D6670",
      border: "#E5DDD2",
      accent: "#C95D49",
      accentInk: "#FFFFFF",
      accentSoft: "#FBE7E2",
      pastelMint: "#DCECE4",
      pastelMintInk: "#1F4B3C",
      pastelSky: "#DCEAF7",
      pastelSkyInk: "#1B466B",
      pastelButter: "#F9EED2",
      pastelButterInk: "#5C4112",
      pastelLavender: "#EAE3F6",
      pastelLavenderInk: "#3F2F60",
    },
    dark: {
      bg: "#13161B",
      surface: "#1B2028",
      card: "#232934",
      ink: "#F4EFEA",
      muted: "#A8B0BA",
      border: "#323A47",
      accent: "#F0A393",
      accentInk: "#1C1414",
      accentSoft: "#3A2628",
      pastelMint: "#1F352E",
      pastelMintInk: "#A6DFC7",
      pastelSky: "#1D3044",
      pastelSkyInk: "#A8D1F5",
      pastelButter: "#38301E",
      pastelButterInk: "#F3D89B",
      pastelLavender: "#2B243B",
      pastelLavenderInk: "#CFC1F2",
    },
  },

  navigation: [
    { label: "Destinations", href: "#destinations" },
    { label: "Tour Packages", href: "#packages" },
    { label: "Our Approach", href: "#approach" },
    { label: "Stories", href: "#stories" },
    { label: "Enquire", href: "#enquire" },
  ],

  hero: {
    kicker: "POSTMARKED ACROSS 14 INDIAN STATES",
    headline: "Unhurried journeys shaped like handwritten postcards.",
    subheadline:
      "We design small-batch and private Indian trips around family-run heritage stays, scenic rail & mountain routes, and local storytellers—never rushed 6 AM bus checklists.",
    primaryCta: {
      label: "Explore Tour Packages",
      href: "#packages",
    },
    secondaryCta: {
      label: "Customise a Trip",
      href: "#enquire",
    },
    heroArt: {
      image: "/images/hero-compass.svg",
      alt: "Pastel postcard illustration showing Himalayan peaks, sun, river wave, and air mail stamp",
      caption: "Autumn–Spring Window Open · 2026 Departures",
    },
    featuredDeparture: {
      tag: "NEXT SMALL GROUP · 8 SEATS LEFT",
      title: "Spiti Mud-House & Monastery Trail",
      dates: "14 – 21 May · Ex-Chandigarh",
      priceInr: 42500,
      href: "#packages",
    },
    moodTiles: [
      { label: "Max Group Size", value: "10 Travellers", tone: "mint" as PastelTone },
      { label: "Avg. Stay Rating", value: "Boutique Homestays", tone: "lavender" as PastelTone },
      { label: "Concierge Desk", value: "24/7 WhatsApp", tone: "butter" as PastelTone },
    ],
  },

  destinationsSection: {
    kicker: "01 / CURATED POSTCARDS",
    title: "Where the map slows down",
    subtitle:
      "Filter by terrain or click any postcard to inspect seasonal notes and jump straight to a matching itinerary or custom quote.",
    regions: [
      "All",
      "Himalayas",
      "Coast & Backwaters",
      "Heritage & Desert",
      "Northeast & Hills",
    ] as const,
  },

  destinations: [
    {
      id: "spiti-kinnaur",
      name: "Spiti & Kinnaur",
      state: "Himachal Pradesh",
      region: "Himalayas",
      tagline: "High-altitude monasteries, apricot orchards & mud-brick homestays",
      description:
        "Gradual acclimatisation through Sangla and Kalpa before crossing into Spiti’s moonscapes, Key Monastery, and fossil villages.",
      bestSeason: "May – Oct",
      elevationOrClimate: "3,800 m avg",
      durationLabel: "8 Days",
      startingPriceInr: 42500,
      image: "/images/spiti-postcard.svg",
      imageAlt: "Pastel postcard illustration of Key Monastery nestled below snowy Spiti peaks",
      tone: "sky",
      featured: true,
      highlights: [
        "Stargazing at Langza & Komic",
        "Hikkim post office postcard drop",
        "Home-cooked Thukpa & sea-buckthorn tea",
      ],
      linkedPackageId: "spiti-postcard",
    },
    {
      id: "alleppey-kumarakom",
      name: "Alleppey & Kumarakom",
      state: "Kerala",
      region: "Coast & Backwaters",
      tagline: "Quiet canals, toddy-tapper canoes & heritage spice bungalows",
      description:
        "Trade crowded highway cruises for dawn country-boat paddles, Munroe Island backwaters, and Fort Kochi art walks.",
      bestSeason: "Oct – Mar",
      elevationOrClimate: "Tropical Lagoon",
      durationLabel: "6 Days",
      startingPriceInr: 36800,
      image: "/images/kerala-postcard.svg",
      imageAlt: "Pastel postcard illustration of a wooden Kerala houseboat framed by palms",
      tone: "mint",
      highlights: [
        "Private kettuvallam overnight stay",
        "Syrian Christian courtyard lunch",
        "Dawn birding at Kumarakom",
      ],
      linkedPackageId: "kerala-slow-canals",
    },
    {
      id: "udaipur-shekhawati",
      name: "Udaipur & Shekhawati",
      state: "Rajasthan",
      region: "Heritage & Desert",
      tagline: "Painted fresco havelis, stepwells & quiet Aravalli lakes",
      description:
        "Beyond the tourist circuits: restored 18th-century merchant havelis, private boat crossings at dusk, and block-print ateliers.",
      bestSeason: "Oct – Feb",
      elevationOrClimate: "Dry Heritage",
      durationLabel: "7 Days",
      startingPriceInr: 48900,
      image: "/images/udaipur-postcard.svg",
      imageAlt: "Pastel postcard illustration of Udaipur lakeside arches and palace domes",
      tone: "rose",
      highlights: [
        "Mandawa fresco walk with archivist",
        "Badi Lake sunset tea",
        "2-night restored stepwell haveli",
      ],
      linkedPackageId: "rajasthan-havelis",
    },
    {
      id: "meghalaya-roots",
      name: "Meghalaya Cloud Trails",
      state: "Meghalaya",
      region: "Northeast & Hills",
      tagline: "Living root bridges, bamboo canyons & Khasi village kitchens",
      description:
        "Trek limestone ridges in Nongriat, kayak crystal-clear Umngot waters, and sleep in timber cabins above misty valleys.",
      bestSeason: "Oct – Apr",
      elevationOrClimate: "1,490 m Mist",
      durationLabel: "6 Days",
      startingPriceInr: 39400,
      image: "/images/meghalaya-postcard.svg",
      imageAlt: "Pastel postcard illustration of a living root bridge and misty waterfall in Meghalaya",
      tone: "lavender",
      featured: true,
      highlights: [
        "Double-decker root bridge trek",
        "Mawphlang sacred grove walk",
        "Khasi smoked-tea tasting",
      ],
      linkedPackageId: "meghalaya-mist",
    },
    {
      id: "coorg-kabini",
      name: "Coorg & Kabini Estates",
      state: "Karnataka",
      region: "Coast & Backwaters",
      tagline: "Shade-grown Arabica estates, monsoon mist & river safaris",
      description:
        "Wake up inside 120-year-old Kodava planters’ cottages with bean-to-cup walks and gentle backwater coracle rides.",
      bestSeason: "Sep – Mar",
      elevationOrClimate: "1,100 m Coffee Hills",
      durationLabel: "5 Days",
      startingPriceInr: 32500,
      image: "/images/coorg-postcard.svg",
      imageAlt: "Pastel postcard illustration of a heritage Coorg coffee estate bungalow",
      tone: "butter",
      highlights: [
        "Single-estate coffee cupping",
        "Kodava pandi curry & akki roti table",
        "Guided Nagarhole buffer trail",
      ],
      linkedPackageId: "kerala-slow-canals",
    },
    {
      id: "pondicherry-chettinad",
      name: "Pondicherry & Chettinad",
      state: "Tamil Nadu & Puducherry",
      region: "Heritage & Desert",
      tagline: "Ochre French villas, Athangudi tile workshops & filter coffee",
      description:
        "Cycle down bougainvillea-draped White Town boulevards before heading south to Karaikudi’s palatial Burma-teak mansions.",
      bestSeason: "Nov – Feb",
      elevationOrClimate: "Coastal Breeze",
      durationLabel: "5 Days",
      startingPriceInr: 31200,
      image: "/images/pondicherry-postcard.svg",
      imageAlt: "Pastel postcard illustration of a Pondicherry French Quarter limewash villa",
      tone: "butter",
      highlights: [
        "Handmade Athangudi tile studio",
        "Dawn promenade heritage cycling",
        "7-course Chettinad banana-leaf feast",
      ],
      linkedPackageId: "rajasthan-havelis",
    },
    {
      id: "zanskar-ladakh",
      name: "Sham Valley & Zanskar",
      state: "Ladakh",
      region: "Himalayas",
      tagline: "Apricot lanes, solar-heated homestays & turquoise confluence",
      description:
        "A gentle Ladakh circuit keeping altitudes below 3,700 m—connecting Alchi’s 11th-century murals with quiet Nubra sand dunes.",
      bestSeason: "Jun – Sep",
      elevationOrClimate: "3,500 m Valley",
      durationLabel: "7 Days",
      startingPriceInr: 46500,
      image: "/images/ladakh-postcard.svg",
      imageAlt: "Pastel postcard illustration of Ladakh snow peaks and a white chorten",
      tone: "sky",
      highlights: [
        "Alchi monastery mural tour",
        "Ladakhi apricot orchard stay",
        "Pangong sunrise camp",
      ],
      linkedPackageId: "spiti-postcard",
    },
  ] as DestinationItem[],

  packagesSection: {
    kicker: "02 / SIGNATURE ITINERARIES",
    title: "Day-by-day plans built with breathing room",
    subtitle:
      "Select a curated route below. The left summary stays pinned while you read each day’s drive, stay, and local table.",
  },

  packages: [
    {
      id: "spiti-postcard",
      code: "PKG-HIM-08",
      name: "Spiti Valley High-Altitude Postcard",
      destination: "Shimla · Sangla · Tabo · Kaza · Chandratal",
      duration: "8 Days / 7 Nights",
      nights: 7,
      days: 8,
      pricePerPersonInr: 42500,
      originalPriceInr: 46000,
      groupSize: "6 – 10 Travellers",
      pace: "High-Altitude Scenic",
      bestMonths: "May to October",
      tone: "sky",
      image: "/images/spiti-postcard.svg",
      imageAlt: "Spiti Valley postcard artwork",
      summary:
        "A carefully paced ascent via Kinnaur so your body acclimatises naturally before spending four unhurried days across Tabo, Kaza, Langza, and Chandratal.",
      waypoints: ["Chandigarh", "Sangla", "Kalpa", "Tabo", "Kaza", "Chandratal", "Manali"],
      inclusions: [
        "7 nights in handpicked mud-houses & heritage mountain lodges",
        "Daily breakfast & home-cooked Ladakhi/Spitian dinners",
        "Experienced mountain-certified Tempo Traveller / Innova Crysta",
        "Oxygen cylinder, oximeter & local Spiti storyteller host",
        "All monastery entry permits & Chandratal camp fees",
      ],
      exclusions: [
        "Flights or trains to Chandigarh and departure from Manali/Chandigarh",
        "Lunches en route & personal cafe stops",
        "Travel insurance covering high-altitude trekking",
      ],
      stayNote: "Family-run solar-heated mud homes in Kaza & Langza with attached modern baths.",
      itinerary: [
        {
          day: 1,
          title: "Chandigarh to Narkanda Pine Ridges",
          route: "Chandigarh → Narkanda (175 km · 5 hrs)",
          stay: "Timber Orchard Lodge, Narkanda",
          meals: "Dinner included",
          summary:
            "Morning pickup from Chandigarh railway station/airport. Climb gradually past Shimla’s cedar forests to a quiet apple-orchard lodge.",
          highlights: ["Hatu Peak sunset walk", "Welcome herbal kahwa circle"],
        },
        {
          day: 2,
          title: "Kinnaur Gorge & Sangla Valley",
          route: "Narkanda → Sangla (165 km · 6 hrs)",
          stay: "Baspa Riverside Cottages",
          meals: "Breakfast & Dinner",
          summary:
            "Follow the Sutlej river into Kinnaur’s dramatic cliffside roads and settle beside the snow-fed Baspa river.",
          highlights: ["Chitkul last-village stroll", "Kamru wooden fort courtyard"],
        },
        {
          day: 3,
          title: "Nako Lake & 1,000-Year-Old Tabo Murals",
          route: "Sangla → Nako → Tabo (180 km · 6.5 hrs)",
          stay: "Spiti Mud Heritage Homestay, Tabo",
          meals: "Breakfast & Dinner",
          summary:
            "Cross the Khab confluence where green hills give way to ochre cliffs. Afternoon visit to Tabo Monastery’s earthen mud-wall frescoes.",
          highlights: ["Nako willow-lined lake walk", "Tabo sunset butter-lamp prayer"],
        },
        {
          day: 4,
          title: "Dhankar Cliff Monastery & Pin Valley",
          route: "Tabo → Dhankar → Mudh → Kaza (95 km · 4 hrs)",
          stay: "Boutique Adobe Inn, Kaza",
          meals: "Breakfast & Dinner",
          summary:
            "Morning drive up to Dhankar perched dramatically above the Spiti–Pin confluence, followed by a relaxed lunch in Pin Valley.",
          highlights: ["Pin Valley ibex lookout", "Sea-buckthorn tasting in Kaza"],
        },
        {
          day: 5,
          title: "Key Monastery, Kibber & Chicham Bridge",
          route: "Kaza local circuit (55 km · Easy pace)",
          stay: "Boutique Adobe Inn, Kaza",
          meals: "Breakfast & Dinner",
          summary:
            "Slow morning with monks’ tea at Key Monastery overlooking the braided river plain, plus Asia’s highest suspension bridge at Chicham.",
          highlights: ["Key Monastery rooftop panorama", "Free evening at Kaza bakery"],
        },
        {
          day: 6,
          title: "Postcards from Hikkim & Langza Fossils",
          route: "Kaza → Langza → Komic → Hikkim (60 km)",
          stay: "Village Mud Homestay, Langza",
          meals: "Breakfast & Dinner",
          summary:
            "Stamp and mail handwritten postcards from the world’s highest post office at Hikkim (4,440 m) and dine beside a wood-fired tandoor.",
          highlights: ["Hikkim post office drop", "Milky Way stargazing session"],
        },
        {
          day: 7,
          title: "Kunzum Pass to Crescent Chandratal Lake",
          route: "Langza → Kunzum La → Chandratal (115 km · 5 hrs)",
          stay: "Comfort Glamping Tents, Batal",
          meals: "Breakfast & Dinner",
          summary:
            "Cross Kunzum La (4,551 m) fluttering with prayer flags and hike the gentle ridge beside sapphire Chandratal Lake.",
          highlights: ["2 km lake-shore walk", "Hot soup under alpine stars"],
        },
        {
          day: 8,
          title: "Atal Tunnel Descent to Manali",
          route: "Chandratal → Atal Tunnel → Manali (115 km · 5 hrs)",
          stay: "Drop-off by 3:00 PM",
          meals: "Breakfast included",
          summary:
            "Descend through Lahaul’s dramatic valley and cross the Atal Tunnel into Old Manali for farewell filter coffee before onward departures.",
          highlights: ["Sissu waterfall stop", "Old Manali farewell brunch"],
        },
      ],
    },
    {
      id: "kerala-slow-canals",
      code: "PKG-KER-06",
      name: "Kerala Backwaters & Spice Estates",
      destination: "Fort Kochi · Kumarakom · Alleppey · Marari",
      duration: "6 Days / 5 Nights",
      nights: 5,
      days: 6,
      pricePerPersonInr: 36800,
      originalPriceInr: 39500,
      groupSize: "2 – 8 Travellers",
      pace: "Slow & Reflective",
      bestMonths: "October to March",
      tone: "mint",
      image: "/images/kerala-postcard.svg",
      imageAlt: "Kerala backwaters postcard artwork",
      summary:
        "From Portuguese-era spice warehouses in Fort Kochi to silent dawn shikaras in Kumarakom and a barefoot coastal cottage in Marari.",
      waypoints: ["Kochi", "Fort Kochi", "Kumarakom", "Alleppey", "Mararikulam"],
      inclusions: [
        "5 nights across heritage Kochi mansions, private houseboat & beach villas",
        "All breakfasts plus 3 curated regional dinners (Sadya & Syrian Christian table)",
        "Private AC sedan with English-speaking local chauffeur",
        "Dawn country-canoe excursion through narrow Kuttanad canals",
        "Guided Fort Kochi spice & Jewish Town heritage walk",
      ],
      exclusions: [
        "Domestic flights to/from Cochin International Airport",
        "Ayurvedic spa treatments (can be pre-booked on request)",
        "Personal beverages & tips",
      ],
      stayNote: "Zero-plastic certified wooden kettuvallam + solar-powered coastal bungalows.",
      itinerary: [
        {
          day: 1,
          title: "Landing in Fort Kochi’s Rain-Tree Lanes",
          route: "COK Airport → Fort Kochi (42 km · 1.5 hrs)",
          stay: "Bastion Courtyard Hotel, Fort Kochi",
          meals: "Welcome refreshments",
          summary:
            "Check into a limewashed colonial townhouse steps from Chinese fishing nets, followed by an unhurried evening gallery stroll.",
          highlights: ["Chinese fishing nets at sunset", "Kathakali backstage make-up viewing"],
        },
        {
          day: 2,
          title: "Mattancherry Spices & Jew Town",
          route: "Fort Kochi heritage circuit (Walking & Tuk-tuk)",
          stay: "Bastion Courtyard Hotel, Fort Kochi",
          meals: "Breakfast & Traditional Lunch",
          summary:
            "Breathe in cardamom and black pepper along Ginger Street before lunch at a family-run heritage kitchen.",
          highlights: ["Mattancherry mural walk", "Pepper-roast culinary demo"],
        },
        {
          day: 3,
          title: "Vembanad Lake & Spice Garden Bungalow",
          route: "Fort Kochi → Kumarakom (65 km · 2 hrs)",
          stay: "Backwater Heritage Homestay, Kumarakom",
          meals: "Breakfast & Home-cooked Dinner",
          summary:
            "Arrive at a four-room homestead tucked behind nutmeg and jackfruit trees. Afternoon hammock time and lakeside toddy-tapping intro.",
          highlights: ["Kumarakom bird sanctuary walk", "Appam & stew home dinner"],
        },
        {
          day: 4,
          title: "Dawn Canoe & Private Kettuvallam Sail",
          route: "Kumarakom → Alleppey Canals (Slow sail)",
          stay: "Private 1/2-Bedroom Timber Houseboat",
          meals: "All Meals on Board",
          summary:
            "Glide silently in a wooden country canoe through 6-foot-wide village waterways before boarding your private houseboat at noon.",
          highlights: ["Fresh karimeen pollichathu lunch", "Starlit deck anchored in paddy fields"],
        },
        {
          day: 5,
          title: "Barefoot Mornings at Marari Cove",
          route: "Alleppey → Mararikulam (18 km · 35 mins)",
          stay: "Marari Palm Cottages",
          meals: "Breakfast & Coastal Dinner",
          summary:
            "Disembark after a lazy breakfast and head to quiet Marari beach—perfect for reading, cycling, or an optional Abhyanga massage.",
          highlights: ["Coir-weaving village visit", "Sunset catamaran shore walk"],
        },
        {
          day: 6,
          title: "Filter Coffee & Kochi Departure",
          route: "Mararikulam → COK Airport (72 km · 2 hrs)",
          stay: "Checkout 11:00 AM",
          meals: "Breakfast included",
          summary:
            "Morning dip and coastal breakfast before your private transfer back to Cochin Airport.",
          highlights: ["Fresh spice-pack souvenir box"],
        },
      ],
    },
    {
      id: "rajasthan-havelis",
      code: "PKG-RAJ-07",
      name: "Udaipur, Bundi & Painted Havelis",
      destination: "Jaipur · Shekhawati · Bundi · Udaipur",
      duration: "7 Days / 6 Nights",
      nights: 6,
      days: 7,
      pricePerPersonInr: 48900,
      groupSize: "2 – 8 Travellers",
      pace: "Balanced Explorer",
      bestMonths: "October to February",
      tone: "rose",
      image: "/images/udaipur-postcard.svg",
      imageAlt: "Udaipur palace arches postcard artwork",
      summary:
        "Skip highway megahotels for intimate restored havelis, stepwell towns like Bundi, artisan workshops, and quiet Aravalli lake corners.",
      waypoints: ["Jaipur", "Mandawa", "Bundi", "Chittorgarh", "Udaipur"],
      inclusions: [
        "6 nights in restored 18th & 19th-century boutique havelis",
        "Daily Rajasthani & continental breakfast",
        "Private AC SUV + curated walking historians in Mandawa & Udaipur",
        "Bagru natural-dye block printing hands-on session",
        "Private Lake Pichola sunset boat transfer",
      ],
      exclusions: [
        "Flights/trains into Jaipur & out of Udaipur",
        "Monument camera fees & personal shopping",
        "Lunches & dinners unless listed",
      ],
      stayNote: "Heritage properties curated for courtyard architecture & warm host families.",
      itinerary: [
        {
          day: 1,
          title: "Pink City Courtyards & Stepwell Dusk",
          route: "Jaipur arrival & Old City walk",
          stay: "Dera Haveli, Bani Park, Jaipur",
          meals: "Welcome high-tea",
          summary:
            "Check into a leafy heritage bungalow and explore Jaipur’s quieter bazaar alleys and Panna Meena ka Kund before dusk.",
          highlights: ["Amber stepwell dusk visit", "Hand-pulled masala chai tasting"],
        },
        {
          day: 2,
          title: "Bagru Block Printing & Shekhawati Frescoes",
          route: "Jaipur → Mandawa (170 km · 3.5 hrs)",
          stay: "Painted Merchant Haveli, Mandawa",
          meals: "Breakfast & Courtyard Dinner",
          summary:
            "Spend the morning printing your own indigo scarf with master Chippa artisans before driving to Shekhawati’s open-air art towns.",
          highlights: ["Natural-dye studio workshop", "Lantern-lit haveli dinner"],
        },
        {
          day: 3,
          title: "Open-Air Gallery of Nawalgarh",
          route: "Mandawa → Nawalgarh → Bundi (290 km · 5 hrs)",
          stay: "Lakefront Haveli, Bundi",
          meals: "Breakfast included",
          summary:
            "Morning guided walk through Nawalgarh’s 19th-century painted murals, then journey south to sleepy, blue-washed Bundi.",
          highlights: ["Podar Haveli museum", "Nawal Sagar evening reflection"],
        },
        {
          day: 4,
          title: "Bundi’s Forgotten Stepwells & Taragarh",
          route: "Bundi local heritage loop",
          stay: "Lakefront Haveli, Bundi",
          meals: "Breakfast included",
          summary:
            "Discover Raniji ki Baori’s carved pillars and miniature painting studios untouched by mass tour groups.",
          highlights: ["Chitrashala palace frescoes", "Local miniature artist tea"],
        },
        {
          day: 5,
          title: "Arrival in White-Walled Udaipur",
          route: "Bundi → Chittorgarh → Udaipur (265 km · 5 hrs)",
          stay: "Lake Pichola Boutique Inn",
          meals: "Breakfast included",
          summary:
            "Stop briefly at Chittorgarh’s hilltop ramparts before arriving in Udaipur in time for rooftop golden hour over Lake Pichola.",
          highlights: ["City Palace outer promenade", "Rooftop Mewari thali evening"],
        },
        {
          day: 6,
          title: "Badi Lake Cycling & Craft Guilds",
          route: "Udaipur countryside (Half-day guided)",
          stay: "Lake Pichola Boutique Inn",
          meals: "Breakfast & Farewell Dinner",
          summary:
            "Morning cycle around tranquil Badi Lake followed by an open afternoon for pottery studios or lakeside reading.",
          highlights: ["Bahubali Hills morning view", "Private Lake Pichola sunset boat"],
        },
        {
          day: 7,
          title: "Udaipur Departure",
          route: "Haveli → Maharana Pratap Airport (24 km)",
          stay: "Checkout 11:00 AM",
          meals: "Breakfast included",
          summary:
            "Unhurried breakfast overlooking the ghats before your airport transfer.",
          highlights: ["Handcrafted souvenir map"],
        },
      ],
    },
    {
      id: "meghalaya-mist",
      code: "PKG-MEG-06",
      name: "Meghalaya Cloud Forests & Bridges",
      destination: "Shillong · Mawphlang · Nongriat · Shnongpdeng",
      duration: "6 Days / 5 Nights",
      nights: 5,
      days: 6,
      pricePerPersonInr: 39400,
      groupSize: "4 – 10 Travellers",
      pace: "Balanced Explorer",
      bestMonths: "October to April",
      tone: "lavender",
      image: "/images/meghalaya-postcard.svg",
      imageAlt: "Meghalaya living root bridge postcard artwork",
      summary:
        "A mindful Northeast circuit blending Shillong’s vinyl & cafe culture, sacred Khasi groves, Nongriat’s root bridges, and clear Umngot waters.",
      waypoints: ["Guwahati", "Shillong", "Mawphlang", "Cherrapunji", "Nongriat", "Shnongpdeng"],
      inclusions: [
        "5 nights in Shillong heritage cottages, canyon eco-lodges & village homestays",
        "Daily breakfast + 3 Khasi & Jaintia community meals",
        "Dedicated Innova Crysta & certified Khasi mountain guide",
        "Nongriat trek support & Umngot kayaking permit",
        "Sacred Grove guided storytelling session",
      ],
      exclusions: [
        "Flights to/from Guwahati Airport (GAU)",
        "Personal trek gear & rain ponchos",
        "Lunches during transit days",
      ],
      stayNote: "Community-owned homestays in Tyrna & eco-cabins perched above Sohra ridges.",
      itinerary: [
        {
          day: 1,
          title: "Umiam Lake & Shillong’s Pine Cafes",
          route: "Guwahati → Umiam → Shillong (105 km · 3 hrs)",
          stay: "Pinewood Heritage Cottage, Shillong",
          meals: "Evening Tea & Snacks",
          summary:
            "Cross the Brahmaputra hills past Umiam Lake into Shillong. Spend the evening discovering Police Bazaar acoustic cafes.",
          highlights: ["Umiam viewpoint coffee", "Laitumkhrah vinyl cafe evening"],
        },
        {
          day: 2,
          title: "Mawphlang Sacred Forest & Sohra Cliffs",
          route: "Shillong → Mawphlang → Cherrapunji (70 km)",
          stay: "Mist Ridge Eco-Cabins, Sohra",
          meals: "Breakfast & Dinner",
          summary:
            "Walk inside an 800-year-old Khasi sacred grove where nothing may be removed, then watch clouds drift across Sohra’s canyons.",
          highlights: ["Sacred grove folklore walk", "Nohkalikai canyon sunset"],
        },
        {
          day: 3,
          title: "Descent to Nongriat Living Root Bridges",
          route: "Tyrna → Nongriat (3,200 stone steps · Guided)",
          stay: "Serene Village Homestay, Nongriat",
          meals: "Breakfast & Village Dinner",
          summary:
            "Take your time descending past suspension bridges to sleep in Nongriat village beside emerald turquoise pools.",
          highlights: ["Double-decker root bridge", "Rainbow Falls afternoon dip"],
        },
        {
          day: 4,
          title: "Bamboo Trails & Shnongpdeng Riverbank",
          route: "Nongriat ascent → Mawlynnong → Shnongpdeng (110 km)",
          stay: "Umngot Riverside Cottages",
          meals: "Breakfast & Riverside Dinner",
          summary:
            "Climb up cool morning steps, pause at Mawlynnong’s skywalks, and reach crystal-clear Umngot river by dusk.",
          highlights: ["Mawlynnong bamboo sky-deck", "Riverside bonfire dinner"],
        },
        {
          day: 5,
          title: "Glass-Clear Kayaking & Krang Suri",
          route: "Shnongpdeng → Krang Suri → Shillong (135 km)",
          stay: "Pinewood Heritage Cottage, Shillong",
          meals: "Breakfast included",
          summary:
            "Morning kayak over visible riverbed pebbles before visiting turquoise Krang Suri falls in Jaintia Hills.",
          highlights: ["Umngot transparent river kayak", "Krang Suri boulder cave trail"],
        },
        {
          day: 6,
          title: "Guwahati Return",
          route: "Shillong → GAU Airport (120 km · 3.5 hrs)",
          stay: "Checkout 9:30 AM",
          meals: "Breakfast included",
          summary:
            "Stop for fresh Assam & Meghalaya single-origin tea packs along the highway before your afternoon flight.",
          highlights: ["Single-origin tea stop"],
        },
      ],
    },
  ] as TourPackage[],

  approachSection: {
    kicker: "03 / WHY TRAVELLERS STAY WITH US",
    title: "Built for people who hate hurried tour buses",
    subtitle:
      "Every Nila Trails trip includes transparent INR pricing, slow-day buffers, and direct access to a real trip designer.",
    tiles: [
      {
        id: "homestays",
        code: "STAY · 01",
        title: "Family-run stays, never cookie-cutter chains",
        subtitle: "82% of our partner stays are locally owned mud-homes, havelis & estate bungalows.",
        detail: "Verified personally every season for warmth, clean baths, and honest regional kitchens.",
        tone: "rose",
        span: "wide",
      },
      {
        id: "pricing",
        code: "FARE · 02",
        title: "Transparent INR quotes",
        subtitle: "Zero hidden permit surcharges or forced shopping stops.",
        detail: "Full day-wise cost sheet shared before you pay a rupee.",
        tone: "mint",
      },
      {
        id: "concierge",
        code: "DESK · 03",
        title: "24/7 WhatsApp trip desk",
        subtitle: "Live weather reroutes & train/flight nudges from Pune.",
        detail: "Real humans on call from touchdown to homecoming.",
        tone: "sky",
      },
      {
        id: "pacing",
        code: "PACE · 04",
        title: "2+ nights per stop rule",
        subtitle: "Unpack once, sleep late, and leave room for spontaneous chai.",
        detail: "No 5 AM hotel hops unless you are catching a mountain pass.",
        tone: "butter",
      },
      {
        id: "impact",
        code: "EARTH · 05",
        title: "Refill-first & zero-plastic kits",
        subtitle: "Steel flasks and local guide cooperatives on every departure.",
        detail: "100% of local storyteller fees go straight to community hosts.",
        tone: "lavender",
        span: "wide",
      },
    ] as TravelStyleTile[],
  },

  storiesSection: {
    kicker: "04 / POSTCARDS BACK HOME",
    title: "Notes from recent journeys",
    stories: [
      {
        id: "story-1",
        quote:
          "Our Kaza mud-house host taught us how to make thukpa while snow drifted outside. Having two buffer mornings meant nobody felt altitude rush.",
        author: "Aarav & Meera Kulkarni",
        city: "Mumbai",
        tripTaken: "Spiti 8-Day Postcard",
        month: "June Departure",
        tone: "sky",
      },
      {
        id: "story-2",
        quote:
          "The dawn country-boat ride through Kumarakom’s narrow canals was magic—no loud engines, just kingfishers and fresh appams waiting onshore.",
        author: "Rohan Deshmukh",
        city: "Bengaluru",
        tripTaken: "Kerala Backwaters",
        month: "November Private Trip",
        tone: "mint",
      },
      {
        id: "story-3",
        quote:
          "Bundi and Shekhawati felt like stepping into an old watercolour book. Every haveli Nila Trails picked had stories older than my grandparents.",
        author: "Ananya Iyer",
        city: "Chennai",
        tripTaken: "Udaipur & Painted Havelis",
        month: "January Departure",
        tone: "rose",
      },
    ] as TravellerStory[],
  },

  enquirySection: {
    kicker: "05 / CUSTOMISE YOUR TRIP",
    title: "Tell us when you want to leave",
    subtitle:
      "Send a quick brief below and our Pune trip designers will reply within 24 hours with a custom route, homestay shortlist, and exact INR breakdown.",
    budgetOptions: [
      "₹30,000 – ₹45,000 / person",
      "₹45,000 – ₹75,000 / person",
      "₹75,000 – ₹1,20,000 / person",
      "₹1,20,000+ (Private Luxury)",
    ],
    moodOptions: [
      "Slow & Scenic",
      "Heritage & Craft",
      "Mountain Trails",
      "Family Retreat",
      "Honeymoon Quiet",
    ],
    monthOptions: [
      "Next 30 Days",
      "Jan – Feb",
      "Mar – May",
      "Jun – Sep",
      "Oct – Dec",
    ],
  },

  contact: {
    phoneDisplay: "+91 20 2615 4890",
    whatsappNumber: "919822014890",
    whatsappDefaultMessage:
      "Hi Nila Trails! I would love help planning a bespoke Indian trip.",
    email: "hello@nilatrails.example.in",
    hours: "Mon – Sat · 10:00 AM – 7:30 PM IST",
    addressLine1: "Bungalow 14, Lane 7, Koregaon Park",
    addressLine2: "Pune, Maharashtra 411001, India",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Koregaon+Park,+Pune,+Maharashtra+411001&output=embed",
    mapDirectUrl:
      "https://maps.google.com/?q=Koregaon+Park,+Pune,+Maharashtra+411001",
    mapCaption: "Walk in for chai & paper maps at our Koregaon Park studio (by appointment).",
  },

  footer: {
    note: "Crafted for boutique travel agencies, mountain outfitters, and curated homestay collectives across India.",
    copyright: "© 2026 Nila Trails (Demo Template). Replace details in site.config.ts.",
    links: [
      { label: "Destinations", href: "#destinations" },
      { label: "Tour Packages", href: "#packages" },
      { label: "Our Approach", href: "#approach" },
      { label: "Traveller Notes", href: "#stories" },
      { label: "Trip Enquiry", href: "#enquire" },
    ],
  },
} as const;
