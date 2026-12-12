export type RegionKey =
  | "All"
  | "Himalayas"
  | "Coast & Backwaters"
  | "Heritage & Stones"
  | "Northeast";

export interface ItineraryDay {
  day: string;
  title: string;
  stay: string;
  meals: string;
  summary: string;
}

export interface TravelCircuit {
  id: string;
  slug: string;
  title: string;
  region: Exclude<RegionKey, "All">;
  location: string;
  duration: string;
  season: string;
  elevationOrPace: string;
  pricePerPersonInr: number;
  groupSize: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  highlights: string[];
  inclusions: string[];
  itinerary: ItineraryDay[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  region: string;
  caption: string;
  note: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  origin: string;
  circuit: string;
  rating: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  couplePriceInr: number;
  groupPriceInr: number;
  unitLabel: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: "Vihaan Voyages",
    tagline: "Slow Indian Circuits & Bespoke Stays",
    city: "Fort Kochi, Kerala",
    email: "concierge@vihaanvoyages.example",
    phoneDisplay: "+91 98470 00142",
    established: "Est. 2019 · Fort Kochi",
  },

  seo: {
    title: "Vihaan Voyages — Slow Indian Circuits & Curated Travel Studio",
    description:
      "Bespoke and small-group Indian journeys across Spiti, Ladakh, Fort Kochi, Hampi, Meghalaya, and Udaipur. Transparent INR pricing and dedicated WhatsApp concierge.",
    siteUrl: "https://vihaanvoyages.example",
    locale: "en_IN",
  },

  colors: {
    light: {
      name: "Morning Chalk",
      background: "#F7F6F2",
      surface: "#EEEDE7",
      card: "#FFFFFF",
      ink: "#17181C",
      muted: "#5B5E68",
      border: "#E2E0D8",
      accent: "#5B5EA6",
      accentInk: "#FFFFFF",
      accentSoft: "#E4E5F7",
      accentPastel: "#C8CAEF",
    },
    dark: {
      name: "Nocturne Horizon",
      background: "#0B0C0F",
      surface: "#13151A",
      card: "#191C23",
      ink: "#F2F1EC",
      muted: "#9EA3AE",
      border: "#262A34",
      accent: "#BFC2F2",
      accentInk: "#11131A",
      accentSoft: "#212438",
      accentPastel: "#C8CAEF",
    },
  },

  navigation: {
    links: [
      { label: "Circuits", href: "#circuits" },
      { label: "Process", href: "#process" },
      { label: "Gallery", href: "#gallery" },
      { label: "Pricing", href: "#pricing" },
      { label: "Enquire", href: "#enquire" },
    ],
    ctaLabel: "Plan a Trip",
    ctaHref: "#enquire",
  },

  hero: {
    headline: "Slow Indian journeys, architecturally paced.",
    subline:
      "Private and small-group circuits from Fort Kochi to high-altitude Spiti, designed with local hosts, transparent INR quotes, and unhurried days.",
    primaryCta: {
      label: "Explore Circuits",
      href: "#circuits",
    },
    secondaryCta: {
      label: "Start Custom Brief",
      href: "#enquire",
    },
    backgroundImage: "/images/hero-horizon.jpg",
    backgroundAlt:
      "Misty Western Ghats mountain ridges above calm palm-lined Kerala backwaters at golden-hour dusk",
  },

  trustStrip: {
    partners: [
      "Kochi Heritage Stays",
      "Himalayan Mountain Guild",
      "Deccan Walks Collective",
      "Responsible Travel India",
    ],
    metrics: [
      { value: "4.9 / 5", label: "Traveller satisfaction" },
      { value: "140+", label: "Private circuits hosted" },
      { value: "18", label: "Regional storytellers" },
      { value: "100%", label: "Transparent INR quotes" },
    ],
  },

  circuitsSection: {
    heading: "Curated circuits & regional routes",
    subline:
      "Filter by landscape or open any circuit for its complete day-by-day itinerary, stays, and per-person INR tariff.",
    regions: [
      "All",
      "Himalayas",
      "Coast & Backwaters",
      "Heritage & Stones",
      "Northeast",
    ] as RegionKey[],
    items: [
      {
        id: "spiti-ridge",
        slug: "spiti-ridge-circuit",
        title: "Spiti Monastery & High Ridge",
        region: "Himalayas",
        location: "Shimla · Sangla · Kaza · Chandratal",
        duration: "8 Days / 7 Nights",
        season: "May – October",
        elevationOrPace: "Up to 4,270 m",
        pricePerPersonInr: 46500,
        groupSize: "2 – 8 Guests",
        image: "/images/spiti-valley.jpg",
        imageAlt: "Ancient whitewashed Himalayan hilltop monastery perched above the winding Spiti riverbed",
        shortDescription:
          "Gradual acclimatisation via Kinnaur into Kaza's cliffside monasteries, fossil hamlets, and glacial camp.",
        highlights: [
          "Gradual Shimla-to-Kaza altitude curve to prevent mountain sickness",
          "Homestay supper with apple-orchard hosts in Kalpa",
          "Sunset walk above Key Monastery and Langza fossil plateau",
        ],
        inclusions: [
          "Private 4x4 SUV with experienced mountain driver",
          "7 nights in verified heritage & mud-brick homestays",
          "Daily breakfast, dinner, and Inner Line Permit paperwork",
        ],
        itinerary: [
          {
            day: "Day 01",
            title: "Chandigarh to Narkanda Pine Ridge",
            stay: "Timberstone Lodge, Narkanda",
            meals: "Dinner",
            summary:
              "Morning pickup from Chandigarh and unhurried climb through deodar forests with an evening orchard walk.",
          },
          {
            day: "Day 02",
            title: "Kinnaur Valley & Kalpa Terrace",
            stay: "Kinnaur Heritage Homestay",
            meals: "Breakfast & Dinner",
            summary:
              "Follow the Sutlej gorge into Sangla and Kalpa for unobstructed views of the Kinnaur Kailash massif.",
          },
          {
            day: "Day 03",
            title: "Nako Lake & Tabo Mud Monastery",
            stay: "Nako Hearth Guesthouse",
            meals: "Breakfast & Dinner",
            summary:
              "Cross the confluence at Khab into cold-desert terrain, visiting the 10th-century murals at Tabo.",
          },
          {
            day: "Day 04",
            title: "Dhankar Cliffside & Arrival in Kaza",
            stay: "Spiti Chalk House, Kaza",
            meals: "Breakfast & Dinner",
            summary:
              "Mid-morning ascent to Dhankar Monastery overlooking the Pin–Spiti river confluence before settling into Kaza.",
          },
          {
            day: "Day 05",
            title: "Key Gompa, Kibber & Langza",
            stay: "Spiti Chalk House, Kaza",
            meals: "Breakfast & Dinner",
            summary:
              "Attend early morning chants at Key Monastery and explore high-altitude villages of Langza and Hikkim.",
          },
          {
            day: "Day 06",
            title: "Kunzum La to Chandratal Camp",
            stay: "Moon Lake Eco Tents",
            meals: "Breakfast & Dinner",
            summary:
              "Cross Kunzum Pass with prayer flags fluttering above the valley and walk the crescent shore of Chandratal.",
          },
          {
            day: "Day 07",
            title: "Atal Tunnel Descent to Manali",
            stay: "Old Manali Stone Cottage",
            meals: "Breakfast & Dinner",
            summary:
              "Drive along the Chandra river valley through the Atal Tunnel for an easy riverside evening in Old Manali.",
          },
          {
            day: "Day 08",
            title: "Departure Transfer to Bhuntar / Chandigarh",
            stay: "Checkout",
            meals: "Breakfast",
            summary:
              "Relaxed morning coffee in apple country followed by a timed drop to airport or railhead.",
          },
        ],
      },
      {
        id: "kochi-backwaters",
        slug: "kochi-kumarakom-slow-coast",
        title: "Fort Kochi & Quiet Backwaters",
        region: "Coast & Backwaters",
        location: "Fort Kochi · Kumarakom · Varkala",
        duration: "6 Days / 5 Nights",
        season: "September – March",
        elevationOrPace: "Coastal Slow Pace",
        pricePerPersonInr: 38900,
        groupSize: "2 – 6 Guests",
        image: "/images/goa-monsoon.jpg",
        imageAlt: "Palm-lined coastal waters and serene monsoon shoreline at twilight",
        shortDescription:
          "Portuguese-era courtyards in Fort Kochi paired with sunrise shikara canals and clifftop chalk paths in Varkala.",
        highlights: [
          "Private spice-warehouse and Jew Town architecture walk",
          "Dawn narrow-canal canoe ride through Kuttanad villages",
          "Authentic Sadya lunch served in a traditional tharavad home",
        ],
        inclusions: [
          "Chauffeur-driven Innova Crysta across all coastal legs",
          "Boutique courtyard villas and 1 private eco-kettuvallam night",
          "Curated heritage walks, backwater canoe, and breakfast daily",
        ],
        itinerary: [
          {
            day: "Day 01",
            title: "Fort Kochi Courtyard Arrival",
            stay: "Bastion Lime Courtyard, Fort Kochi",
            meals: "Welcome High Tea",
            summary:
              "Check into a restored 19th-century merchant house and stroll Princess Street toward the Chinese fishing nets.",
          },
          {
            day: "Day 02",
            title: "Mattancherry Spice Lanes & Art Spaces",
            stay: "Bastion Lime Courtyard, Fort Kochi",
            meals: "Breakfast & Local Lunch",
            summary:
              "Guided morning walk through pepper warehouses, contemporary galleries, and an evening Kathakali green-room preview.",
          },
          {
            day: "Day 03",
            title: "Kumarakom Lagoon & Private Kettuvallam",
            stay: "Private Timber Houseboat",
            meals: "All Meals Onboard",
            summary:
              "Board a solar-assisted single-bedroom houseboat gliding past paddy bunds and village toddy shops.",
          },
          {
            day: "Day 04",
            title: "Sunrise Shikara & Varkala Red Cliffs",
            stay: "Cliffside Chalk Villa, Varkala",
            meals: "Breakfast",
            summary:
              "Explore narrow coconut-lined canals at dawn before driving south to Varkala's quiet North Cliff.",
          },
          {
            day: "Day 05",
            title: "Mangrove Kayaking & Ayurvedic Unwind",
            stay: "Cliffside Chalk Villa, Varkala",
            meals: "Breakfast & Dinner",
            summary:
              "Morning paddle on Paravur backwaters followed by an unhurried afternoon overlooking the Arabian Sea.",
          },
          {
            day: "Day 06",
            title: "Trivandrum Airport Transfer",
            stay: "Checkout",
            meals: "Breakfast",
            summary:
              "Morning filter coffee by the sea and smooth 75-minute transfer to Trivandrum International Airport.",
          },
        ],
      },
      {
        id: "hampi-deccan",
        slug: "hampi-badami-stone-heritage",
        title: "Deccan Stepwells & Stone Heritage",
        region: "Heritage & Stones",
        location: "Badami · Pattadakal · Hampi",
        duration: "5 Days / 4 Nights",
        season: "October – February",
        elevationOrPace: "Heritage Walk Pace",
        pricePerPersonInr: 31500,
        groupSize: "2 – 8 Guests",
        image: "/images/stepwell-heritage.jpg",
        imageAlt: "Sunlit carved geometric stone steps inside an ancient Indian stepwell",
        shortDescription:
          "Trace Chalukyan rock-cut caves and Vijayanagara granite monoliths with architectural historians at sunrise.",
        highlights: [
          "Sunrise coracle crossing on the Tungabhadra river",
          "Private historian-led walk through Vittala & Royal Enclosure",
          "Bespoke boulder-hill picnic overlooking Matanga Hill",
        ],
        inclusions: [
          "AC sedan/SUV from Hubballi or Bengaluru rail/air hub",
          "4 nights in design-led heritage lodges",
          "Licensed ASI architectural guide and daily breakfast",
        ],
        itinerary: [
          {
            day: "Day 01",
            title: "Badami Sandstone Cliffs & Agastya Tank",
            stay: "Badami Courtyard Lodge",
            meals: "Dinner",
            summary:
              "Arrive via Hubballi and climb the 6th-century Chalukyan cave temples glowing warm amber before dusk.",
          },
          {
            day: "Day 02",
            title: "Aihole, Pattadakal & Drive to Hampi",
            stay: "Tungabhadra Boulder Retreat",
            meals: "Breakfast & Dinner",
            summary:
              "Trace the cradle of Indian temple architecture at Aihole and UNESCO-listed Pattadakal en route to Hampi.",
          },
          {
            day: "Day 03",
            title: "Hampi Sacred Centre & Sunrise Coracle",
            stay: "Tungabhadra Boulder Retreat",
            meals: "Breakfast",
            summary:
              "Dawn walk up Hemakuta Hill, Virupaksha bazaar ruins, and a quiet afternoon sketching among riverside boulders.",
          },
          {
            day: "Day 04",
            title: "Vittala Chariot & Anegundi Village",
            stay: "Tungabhadra Boulder Retreat",
            meals: "Breakfast & Farewell Supper",
            summary:
              "Explore the stone musical pillars of Vittala Temple before crossing to Anegundi's banana-fibre craft studios.",
          },
          {
            day: "Day 05",
            title: "Return Transfer via Hubballi / Hospet",
            stay: "Checkout",
            meals: "Breakfast",
            summary:
              "Leisurely breakfast overlooking palm groves and private transfer for onward flights or Vande Bharat rail.",
          },
        ],
      },
      {
        id: "meghalaya-clouds",
        slug: "meghalaya-living-bridges-trail",
        title: "Meghalaya Mist & Living Bridges",
        region: "Northeast",
        location: "Shillong · Cherrapunji · Mawlynnong",
        duration: "6 Days / 5 Nights",
        season: "October – April",
        elevationOrPace: "Moderate Trail Pace",
        pricePerPersonInr: 41200,
        groupSize: "2 – 8 Guests",
        image: "/images/meghalaya-mist.jpg",
        imageAlt: "Tranquil water sanctuary framed by stone courtyard walls and tropical greenery",
        shortDescription:
          "Walk through cloud-wrapped Khasi ridges, emerald limestone pools, and centuries-old living root bridges.",
        highlights: [
          "Early-access descent to Nongriat Double-Decker Root Bridge",
          "Acoustic Khasi folk evening hosted in Shillong",
          "Crystal-clear Umngot river canoeing near Shnongpdeng",
        ],
        inclusions: [
          "Private SUV from Guwahati with local Khasi driver-guide",
          "5 nights in pine-timber lodges and community cottages",
          "Guided treks, boat fees, and daily breakfast",
        ],
        itinerary: [
          {
            day: "Day 01",
            title: "Guwahati to Shillong Pine Highlands",
            stay: "Laitumkhrah Timber Villa, Shillong",
            meals: "Dinner",
            summary:
              "Drive past Umiam Lake into Shillong for a relaxed café walk and curated Khasi tasting dinner.",
          },
          {
            day: "Day 02",
            title: "Laitlum Canyon & Sacred Mawphlang Forest",
            stay: "Laitumkhrah Timber Villa, Shillong",
            meals: "Breakfast & Lunch",
            summary:
              "Morning walk through the ancient Mawphlang sacred grove followed by sweeping ridge views at Laitlum.",
          },
          {
            day: "Day 03",
            title: "Sohra Plateaus & Nohkalikai Mist",
            stay: "Sohra Ridge Cottages",
            meals: "Breakfast & Dinner",
            summary:
              "Explore limestone caverns and Wei Sawdong waterfalls along the dramatic edge of the Cherrapunji plateau.",
          },
          {
            day: "Day 04",
            title: "Nongriat Living Root Bridge Trek",
            stay: "Sohra Ridge Cottages",
            meals: "Breakfast & Trail Lunch",
            summary:
              "Descend stone steps with a village naturalist to the bio-engineered root bridges and turquoise Rainbow Falls.",
          },
          {
            day: "Day 05",
            title: "Shnongpdeng Clear Waters & Mawlynnong",
            stay: "Khasi Courtyard Stay",
            meals: "Breakfast & Dinner",
            summary:
              "Kayak on transparent river waters at Shnongpdeng and spend the evening in quiet Mawlynnong village.",
          },
          {
            day: "Day 06",
            title: "Scenic Return to Guwahati Airport",
            stay: "Checkout",
            meals: "Breakfast",
            summary:
              "Morning walk through bamboo pathways and direct afternoon transfer back to Guwahati Airport.",
          },
        ],
      },
      {
        id: "ladakh-mirror",
        slug: "ladakh-sham-pangong-passes",
        title: "Jaipur Havelis & Aravalli Twilight",
        region: "Heritage & Stones",
        location: "Jaipur · Samode · Shekhawati",
        duration: "6 Days / 5 Nights",
        season: "October – March",
        elevationOrPace: "Unhurried Heritage Pace",
        pricePerPersonInr: 42800,
        groupSize: "2 – 8 Guests",
        image: "/images/jaipur-dusk.jpg",
        imageAlt: "Rajasthani pink sandstone palace arches glowing in warm evening twilight",
        shortDescription:
          "Acclimatisation-first Ladakh circuit linking apricot-lined Sham Valley, Nubra dunes, and quiet Pangong shores.",
        highlights: [
          "48-hour Leh and Sham Valley oxygen acclimatisation window",
          "Private butter-tea morning at Thiksey & Hemis monasteries",
          "Stargazing session beside Pangong Tso at 4,225 m",
        ],
        inclusions: [
          "Private Innova/Xylo with medical oxygen cylinder onboard",
          "6 nights in boutique earthen-plaster Ladakh stays",
          "Restricted Area Permits, daily breakfast, and dinner",
        ],
        itinerary: [
          {
            day: "Day 01",
            title: "Leh Arrival & Mandatory Rest",
            stay: "Stok Earthen Retreat, Leh",
            meals: "Dinner",
            summary:
              "Quiet airport pickup, herbal kahwa welcome, and zero strenuous activity to acclimatise comfortably.",
          },
          {
            day: "Day 02",
            title: "Sham Valley, Alchi & Basgo Ruins",
            stay: "Ule Apricot Homestead",
            meals: "Breakfast & Dinner",
            summary:
              "Gentle lower-altitude drive along the Indus to 11th-century Alchi frescoes and apricot orchards.",
          },
          {
            day: "Day 03",
            title: "Return via Lamayuru Moonland to Leh",
            stay: "Stok Earthen Retreat, Leh",
            meals: "Breakfast & Dinner",
            summary:
              "Visit cliff-perched Lamayuru Monastery and Leh's old town mud-brick restoration quarter.",
          },
          {
            day: "Day 04",
            title: "Khardung La into Nubra Valley",
            stay: "Hunder Dune Pavilion",
            meals: "Breakfast & Dinner",
            summary:
              "Cross Khardung La pass into the Shyok–Nubra confluence with quiet evening walks on silver sand dunes.",
          },
          {
            day: "Day 05",
            title: "Turtuk Border Hamlet & Shyok Gorge",
            stay: "Pangong Shore Cabins",
            meals: "Breakfast & Dinner",
            summary:
              "Morning visit to Balti heritage lanes in Turtuk or Diskit before taking the dramatic Shyok route to Pangong.",
          },
          {
            day: "Day 06",
            title: "Sunrise at Pangong & Chang La Return",
            stay: "Stok Earthen Retreat, Leh",
            meals: "Breakfast & Farewell Ladakhi Meal",
            summary:
              "Watch morning indigo shift to pastel turquoise across the lake before descending Chang La back to Leh.",
          },
          {
            day: "Day 07",
            title: "Leh Airport Departure",
            stay: "Checkout",
            meals: "Breakfast",
            summary:
              "Early morning transfer to Kushok Bakula Rimpochee Airport for scenic mountain flights out.",
          },
        ],
      },
      {
        id: "udaipur-aravalli",
        slug: "udaipur-jawai-aravalli-lakes",
        title: "Udaipur Courtyards & Aravalli Lakes",
        region: "Heritage & Stones",
        location: "Udaipur · Devigarh · Jawai",
        duration: "5 Days / 4 Nights",
        season: "October – March",
        elevationOrPace: "Leisure Heritage",
        pricePerPersonInr: 44000,
        groupSize: "2 – 6 Guests",
        image: "/images/udaipur-courtyard.jpg",
        imageAlt: "Ornate carved Rajasthani sandstone courtyard arches overlooking calm lake waters in Udaipur",
        shortDescription:
          "White-lime lakefront havelis in Udaipur balanced with granite leopard hills and quiet rural stepwells.",
        highlights: [
          "Private sunset rowboat across Lake Pichola",
          "Early-morning artisan walk through Old City miniature ateliers",
          "Naturalist-led dusk safari across Jawai granite outcrops",
        ],
        inclusions: [
          "Private luxury SUV across Udaipur and Jawai",
          "4 nights in restored lakefront haveli & granite tented lodge",
          "Guided heritage walks, Jawai drive, and daily breakfast",
        ],
        itinerary: [
          {
            day: "Day 01",
            title: "Udaipur Old Quarter & Rooftop Dusk",
            stay: "Lal Ghat Haveli, Udaipur",
            meals: "Welcome Dinner",
            summary:
              "Arrive in Udaipur and settle into a tranquil lakeside courtyard away from busy market traffic.",
          },
          {
            day: "Day 02",
            title: "City Palace, Stepwells & Pichola Boat",
            stay: "Lal Ghat Haveli, Udaipur",
            meals: "Breakfast",
            summary:
              "Early architectural tour before crowds gather, followed by hidden stepwells and a private evening boat ride.",
          },
          {
            day: "Day 03",
            title: "Ranakpur Marble Pillars to Jawai Hills",
            stay: "Jawai Granite Camp",
            meals: "Breakfast & Dinner",
            summary:
              "Pause at the intricate 15th-century marble halls of Ranakpur en route to the peaceful hills of Jawai.",
          },
          {
            day: "Day 04",
            title: "Granite Outcrop Safari & Shepherd Tea",
            stay: "Jawai Granite Camp",
            meals: "Breakfast, Picnic & Dinner",
            summary:
              "Dawn and dusk 4x4 drives through Rabari pastoral landscapes searching for Jawai's wild leopards.",
          },
          {
            day: "Day 05",
            title: "Return to Udaipur Airport",
            stay: "Checkout",
            meals: "Breakfast",
            summary:
              "Unrushed breakfast in the Aravalli hills and comfortable 2.5-hour transfer back to Dabok Airport.",
          },
        ],
      },
    ] as TravelCircuit[],
  },

  processSection: {
    heading: "How your journey takes shape",
    subline:
      "Four calm, transparent stages from initial conversation to on-ground support across India.",
    steps: [
      {
        number: "01",
        title: "Share your pace & dates",
        description:
          "Tell us where you want to go, how long you have, and whether you prefer slow mornings, mountain trails, or culinary walks.",
      },
      {
        number: "02",
        title: "Architectural route blueprint",
        description:
          "Within 24 hours we send a custom day-by-day itinerary with exact drive times, altitude curves, and verified stays.",
      },
      {
        number: "03",
        title: "Single-sheet INR clarity",
        description:
          "One clean tariff covering vehicle, permits, stays, and local storytellers — zero hidden surcharges or surprise add-ons.",
      },
      {
        number: "04",
        title: "Dedicated WhatsApp desk",
        description:
          "Throughout your trip, a single Kochi-based trip coordinator handles live weather reroutes, table bookings, and check-ins.",
      },
    ] as ProcessStep[],
  },

  gallerySection: {
    heading: "Field notes & landscape studies",
    subline:
      "Click any study to inspect route notes, elevation windows, and seasonal light across our favourite circuits.",
    items: [
      {
        id: "gal-spiti",
        title: "Key Monastery Ridge",
        region: "Spiti Valley · Himachal Pradesh",
        caption: "4,166 m · Crisp June twilight over the Spiti riverbed",
        note: "Best photographed between 18:15 and 18:45 IST from the northern hairpin trail.",
        image: "/images/spiti-valley.jpg",
        alt: "Whitewashed Himalayan monastery perched on Spiti Valley cliffs above turquoise river",
        featured: true,
      },
      {
        id: "gal-kerala",
        title: "Malabar Monsoon Dusk",
        region: "Arabian Sea · Coastline",
        caption: "Sea level · Palm-lined shores after evening showers",
        note: "Golden coastal light emerges between 17:45 and 18:20 IST along quiet fishing coves.",
        image: "/images/goa-monsoon.jpg",
        alt: "Palm-lined coastal waters and serene monsoon shoreline at dusk",
      },
      {
        id: "gal-hampi",
        title: "Stepwell Morning Geometry",
        region: "Deccan & Western India",
        caption: "510 m · Crisp diagonal light across carved stone steps",
        note: "Early morning light casts clean geometric shadows across centuries-old reservoirs.",
        image: "/images/stepwell-heritage.jpg",
        alt: "Sunlit carved geometric stone steps inside an ancient Indian stepwell",
      },
      {
        id: "gal-meghalaya",
        title: "Nongriat Cloud Gorge",
        region: "East Khasi Hills · Meghalaya",
        caption: "1,180 m · Bio-engineered Ficus elastica root arches",
        note: "Post-monsoon October brings emerald plunge pools and clear canyon views.",
        image: "/images/meghalaya-mist.jpg",
        alt: "Tranquil water sanctuary framed by stone courtyard walls and tropical greenery",
      },
      {
        id: "gal-ladakh",
        title: "Amber Sandstone Twilight",
        region: "Jaipur · Rajasthan",
        caption: "431 m · Terracotta haveli arches at blue hour",
        note: "Dusk softens the ochre facade of old Jaipur courtyards before lantern lighting.",
        image: "/images/jaipur-dusk.jpg",
        alt: "Rajasthani pink sandstone palace arches glowing in warm evening twilight",
        featured: true,
      },
      {
        id: "gal-udaipur",
        title: "Pichola Lime Arches",
        region: "Udaipur · Rajasthan",
        caption: "600 m · Quiet courtyard arches above Aravalli waters",
        note: "Private wooden boats depart Lal Ghat an hour before sunset.",
        image: "/images/udaipur-courtyard.jpg",
        alt: "Heritage sandstone pavilion arches overlooking calm lake waters in Udaipur",
      },
    ] as GalleryItem[],
  },

  testimonialsSection: {
    heading: "Notes from recent travellers",
    subline:
      "Honest reflections from couples, families, and solo architects who travelled India at a calmer cadence.",
    items: [
      {
        id: "t-1",
        quote:
          "Vihaan Voyages paced our Spiti climb so thoughtfully that neither of my parents felt altitude fatigue. Every homestay felt hand-picked rather than pulled from a catalogue.",
        author: "Ananya & Siddharth Menon",
        origin: "Bengaluru",
        circuit: "Spiti Monastery & High Ridge · 8 Days",
        rating: "5.0 / 5",
      },
      {
        id: "t-2",
        quote:
          "No rushed museum checklists. Having a historian walk us through Hampi at 6:15 AM before anyone else arrived completely changed how we experienced the Deccan.",
        author: "Rohan Deshmukh",
        origin: "Mumbai",
        circuit: "Hampi Boulders & Deccan Stones · 5 Days",
        rating: "4.9 / 5",
      },
      {
        id: "t-3",
        quote:
          "Their WhatsApp concierge rerouted our Meghalaya waterfall day seamlessly when fog rolled in, finding us an unforgettable Khasi kitchen table in Sohra instead.",
        author: "Meera Subramanian",
        origin: "Chennai",
        circuit: "Meghalaya Mist & Living Bridges · 6 Days",
        rating: "5.0 / 5",
      },
      {
        id: "t-4",
        quote:
          "Transparent INR breakdown from day one, spotless Innova drivers, and genuinely peaceful courtyard stays across Fort Kochi and Varkala.",
        author: "Kabir & Elena Kapoor",
        origin: "New Delhi",
        circuit: "Fort Kochi & Quiet Backwaters · 6 Days",
        rating: "4.9 / 5",
      },
      {
        id: "t-5",
        quote:
          "We travelled with two kids to Ladakh and felt deeply cared for — oxygen-equipped vehicle, unhurried Leh rest days, and warm hosts everywhere.",
        author: "Dr. Nandini Kulkarni",
        origin: "Pune",
        circuit: "Ladakh Passes & Mirror Lakes · 7 Days",
        rating: "5.0 / 5",
      },
    ] as TestimonialItem[],
  },

  pricingSection: {
    heading: "Transparent planning & circuit tiers",
    subline:
      "Compare how you can travel with us — from custom route blueprints to full private concierge expeditions in INR.",
    tiers: [
      {
        id: "blueprint",
        name: "Route Blueprint",
        subtitle: "For self-drive or independent rail travellers who want expert pacing.",
        couplePriceInr: 14500,
        groupPriceInr: 19500,
        unitLabel: "flat planning fee",
        features: [
          "Custom day-by-day architectural route PDF",
          "Vetted homestay & heritage booking shortlist",
          "Drive-time, fuel stop & permit checklist",
          "2 video planning calls before departure",
        ],
        ctaLabel: "Select Route Blueprint",
      },
      {
        id: "curated-private",
        name: "Curated Private Circuit",
        subtitle: "Our signature turnkey Indian circuit with stays, vehicle & local walks.",
        couplePriceInr: 44000,
        groupPriceInr: 36500,
        unitLabel: "per guest (5–7 days)",
        highlighted: true,
        features: [
          "Boutique heritage & verified eco-homestays",
          "Private Innova / 4x4 mountain SUV + vetted driver",
          "All Inner Line Permits & entry logistics",
          "24x7 Fort Kochi WhatsApp trip coordinator",
        ],
        ctaLabel: "Select Curated Circuit",
      },
      {
        id: "full-expedition",
        name: "Concierge Expedition",
        subtitle: "Collector-grade stays, private historians, and seamless regional flights.",
        couplePriceInr: 89000,
        groupPriceInr: 74000,
        unitLabel: "per guest (7–10 days)",
        features: [
          "Restored palaces, design lodges & private boats",
          "Specialist historians, naturalists & culinary hosts",
          "Airport VIP assistance & domestic flight coordination",
          "Dedicated trip manager on call throughout India",
        ],
        ctaLabel: "Select Concierge Expedition",
      },
    ] as PricingTier[],
  },

  faqSection: {
    heading: "Practical details & questions",
    subline:
      "Everything travellers commonly ask before locking dates, permits, or custom Indian routes.",
    items: [
      {
        id: "faq-1",
        question: "Do you handle Inner Line Permits for Spiti, Ladakh, and Meghalaya?",
        answer:
          "Yes. For all Curated Private and Concierge circuits, our team prepares and secures Restricted Area and Inner Line Permits in advance using digital ID copies so you never queue at regional offices.",
      },
      {
        id: "faq-2",
        question: "Are quoted INR prices final, or are GST and driver allowances added later?",
        answer:
          "Every quote is issued on a single transparent sheet showing stay tariffs, vehicle & driver bata, tolls, permits, and applicable 5% GST clearly itemised before you pay any booking advance.",
      },
      {
        id: "faq-3",
        question: "Can we customise an existing circuit for slow mornings or travelling with elders?",
        answer:
          "Every circuit can be softened or extended. We routinely add extra acclimatisation nights in Leh or Kalpa, swap long hikes for scenic drives, and choose ground-floor courtyard rooms.",
      },
      {
        id: "faq-4",
        question: "What is your cancellation and weather-rescheduling policy?",
        answer:
          "Cancellations made 30+ days before departure receive a 90% refund (or 100% credit valid for 18 months). If landslides or mountain weather close a pass mid-trip, our WhatsApp desk immediately reroutes stays at no planning fee.",
      },
      {
        id: "faq-5",
        question: "How far in advance should we book peak Himalayan or Kerala winter dates?",
        answer:
          "For October–February coastal & Rajasthan travel or June–September Ladakh/Spiti windows, booking 6 to 10 weeks ahead ensures our preferred small boutique homestays remain available.",
      },
    ] as FaqItem[],
  },

  enquirySection: {
    heading: "Begin your custom route brief",
    subline:
      "Share your dates and preferred landscape below — or send the completed brief straight to our Fort Kochi WhatsApp desk.",
    months: [
      "January 2027",
      "February 2027",
      "March 2027",
      "April 2027",
      "May 2027",
      "June 2027",
      "September 2027",
      "October 2027",
      "November 2027",
      "December 2027",
    ],
    groupSizes: ["2 Travellers", "3–4 Travellers", "5–8 Small Group", "Solo Custom"],
    studioLocation: {
      title: "Fort Kochi Travel Studio",
      address: "1/382 Bastion Street, Fort Kochi, Ernakulam, Kerala 682001",
      hours: "Mon – Sat · 09:30 AM to 06:30 PM IST",
      mapsEmbedUrl:
        "https://www.google.com/maps?q=Fort+Kochi,+Kerala+682001&output=embed",
      mapsDirectionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Fort+Kochi+Kerala+682001",
    },
  },

  whatsapp: {
    number: "919847000142",
    defaultMessage:
      "Namaste Vihaan Voyages, I would like help planning a custom Indian travel circuit.",
    buttonLabel: "WhatsApp Desk",
  },

  footer: {
    note: "Curated slow-travel itineraries across India, anchored from Fort Kochi.",
    licenseNote:
      "Sample travel studio content & bespoke MIT-licensed SVG landscape studies.",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "YouTube", href: "https://youtube.com" },
      { label: "Journal", href: "#gallery" },
    ],
  },
} as const;
