export interface NavLink {
  label: string;
  href: string;
}

export interface SearchField {
  id: string;
  label: string;
  placeholder: string;
  icon: "location" | "calendar";
}

export interface InlineIntroSegment {
  type: "text" | "image";
  content?: string;
  src?: string;
  alt?: string;
}

export interface VillaDetail {
  label: string;
  value: string;
}

export interface BookingCardField {
  label: string;
  value: string;
  muted?: boolean;
}

export interface VillaSpace {
  id: string;
  index: string;
  title: string;
  category: string;
  detailLabel: string;
  detailValue: string;
  src: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface AttractionDetail {
  label: string;
  value: string;
}

export interface TimelineMoment {
  id: string;
  time: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}

export const siteData = {
  brand: {
    name: "Island Stayz",
    domain: "JamaicaStayz.com",
    tagline: "Private Villa Stays in Jamaica",
    logo: {
      src: "/images/logo.png",
      alt: "Island Stayz — Jamaica Vacation Rentals",
      width: 2000,
      height: 688,
    },
  },
  metadata: {
    title: "Island Stayz — Private Villa Stays in Jamaica",
    description:
      "Curated vacation accommodation in Runaway Bay, Jamaica. Discover Tamarind Tree Resort with Island Stayz.",
  },
  header: {
    navLinks: [
      { label: "The Villa", href: "#villa" },
      { label: "Spaces", href: "#spaces" },
      { label: "Gallery", href: "#gallery" },
      { label: "Ocho Rios", href: "#attraction" },
      { label: "Services", href: "#coming-soon" },
    ] satisfies NavLink[],
    cta: {
      label: "Contact",
      href: "#footer",
    },
    mobileMenuLabel: "Menu",
    closeMenuLabel: "Close",
  },
  hero: {
    eyebrow: "Runaway Bay · Jamaica",
    headline: "Calm Island Living on Jamaica’s North Coast",
    subtitle:
      "Tamarind Tree Resort — a private three-bedroom villa stay curated by Island Stayz.",
    image: {
      src: "/images/Tamarind Tree Resort 1003547032.jpg",
      alt: "Tamarind Tree Resort villa exterior and poolside terrace in Runaway Bay, Jamaica",
    },
    skySlider: {
      promptLabel: "Drag the sky",
      minMinutes: 360, // 06:00
      maxMinutes: 1380, // 23:00
      defaultMinutes: 540, // 09:00
      stepMinutes: 5,
      markers: [
        { minutes: 360, label: "06:00" },
        { minutes: 600, label: "10:00" },
        { minutes: 840, label: "14:00" },
        { minutes: 1080, label: "18:00" },
        { minutes: 1380, label: "23:00" },
      ],
      periods: [
        { maxMinutes: 450, label: "Dawn" },
        { maxMinutes: 690, label: "Morning Light" },
        { maxMinutes: 930, label: "Midday Sun" },
        { maxMinutes: 1050, label: "Late Afternoon" },
        { maxMinutes: 1140, label: "Golden Sunset" },
        { maxMinutes: 1230, label: "Dusk" },
        { maxMinutes: 1380, label: "Island Night" },
      ],
    },
    scrollHint: "Scroll to explore",
  },
  intro: {
    eyebrow: "The Island Stayz Vision",
    badge: "Runaway Bay",
    segments: [
      { type: "text", content: "Curated " },
      {
        type: "image",
        src: "/images/Tamarind Tree Resort 1003514504.jpg",
        alt: "Covered stone terrace entrance at Tamarind Tree Resort",
      },
      { type: "text", content: " island stays for " },
      {
        type: "image",
        src: "/images/Tamarind Tree Resort 1003514520.jpg",
        alt: "Poolside terrace surrounded by tropical palms",
      },
      { type: "text", content: " unhurried days, simple planning, and " },
      {
        type: "image",
        src: "/images/Tamarind Tree Resort 1003514505.jpg",
        alt: "Shaded tropical lawn and grounds in Runaway Bay",
      },
      { type: "text", content: " memorable time across Jamaica." },
    ] satisfies InlineIntroSegment[],
    body: "Island Stayz is designed as one calm place to discover your stay, plan your dates, and arrange island travel details with ease.",
    ctaLabel: "Explore the villa",
    ctaHref: "#villa",
  },
  featuredVilla: {
    eyebrow: "Featured Villa",
    badge: "Runaway Bay, Jamaica",
    name: "Tamarind Tree Resort",
    location: "Runaway Bay, Jamaica",
    bedrooms: "3 bedrooms",
    price: "US$310 a night",
    rateAmount: "US$310",
    rateUnit: "per night",
    ctaLabel: "View villa gallery",
    ctaHref: "#gallery",
    image: {
      src: "/images/Tamarind Tree Resort 1003514520.jpg",
      alt: "Tamarind Tree Resort pool deck and tropical surroundings in Runaway Bay, Jamaica",
    },
    details: [
      { label: "Property", value: "Tamarind Tree Resort" },
      { label: "Location", value: "Runaway Bay, Jamaica" },
      { label: "Accommodation", value: "3 bedrooms" },
      { label: "Nightly rate", value: "US$310 a night" },
      { label: "Bathrooms", value: "To be confirmed" },
      { label: "Maximum guests", value: "To be confirmed" },
      { label: "Check-in & check-out", value: "To be confirmed" },
      { label: "Amenities & house rules", value: "To be confirmed" },
    ] satisfies VillaDetail[],
    bookingCard: {
      badge: "Preview Only",
      subtitle: "Tamarind Tree Resort · 3 bedrooms",
      fields: [
        { label: "Check-in", value: "Select date" },
        { label: "Check-out", value: "Select date" },
        { label: "Guests", value: "To be confirmed", muted: true },
      ] satisfies BookingCardField[],
      summaryRows: [
        { label: "Nightly rate", value: "US$310 a night" },
        { label: "Taxes & fees", value: "To be confirmed", muted: true },
        { label: "Cancellation terms", value: "To be confirmed", muted: true },
      ] satisfies BookingCardField[],
      buttonLabel: "View Villa Spaces",
      buttonHref: "#spaces",
      note: "Display template only — online booking & card payments to be connected.",
    },
  },
  villaSpaces: {
    eyebrow: "Villa Spaces",
    badge: "Swipe or Drag",
    title: "Spaces Across Tamarind Tree Resort",
    subtitle:
      "Browse the indoor and outdoor areas of the property. Room measurements and full specifications are marked to be confirmed.",
    items: [
      {
        id: "space-pool-terrace",
        index: "01",
        title: "Poolside Terrace",
        category: "Outdoor",
        detailLabel: "Specifications",
        detailValue: "To be confirmed",
        src: "/images/Tamarind Tree Resort 1003547032.jpg",
        alt: "Sunlit pool terrace and exterior facade at Tamarind Tree Resort",
      },
      {
        id: "space-veranda",
        index: "02",
        title: "Covered Veranda",
        category: "Entrance",
        detailLabel: "Specifications",
        detailValue: "To be confirmed",
        src: "/images/Tamarind Tree Resort 1003514504.jpg",
        alt: "Covered stone terrace entrance with potted tropical plants",
      },
      {
        id: "space-living",
        index: "03",
        title: "Living & Dining Area",
        category: "Interior",
        detailLabel: "Specifications",
        detailValue: "To be confirmed",
        src: "/images/Tamarind Tree Resort 1003514510.jpg",
        alt: "Tiled interior living and dining space at Tamarind Tree Resort",
      },
      {
        id: "space-bedroom",
        index: "04",
        title: "Bedroom Suite",
        category: "3 Bedrooms",
        detailLabel: "Bed setup & sizing",
        detailValue: "To be confirmed",
        src: "/images/Tamarind Tree Resort 1003514512.jpg",
        alt: "Guest bedroom with natural light and crisp patterned bedding",
      },
      {
        id: "space-kitchen",
        index: "05",
        title: "Kitchen & Dining",
        category: "Interior",
        detailLabel: "Specifications",
        detailValue: "To be confirmed",
        src: "/images/Tamarind Tree Resort 1003514514.jpg",
        alt: "Kitchen and dining room inside Tamarind Tree Resort",
      },
      {
        id: "space-grounds",
        index: "06",
        title: "Tropical Grounds",
        category: "Outdoors",
        detailLabel: "Specifications",
        detailValue: "To be confirmed",
        src: "/images/Tamarind Tree Resort 1003514505.jpg",
        alt: "Shaded green lawn and mature trees on the resort grounds",
      },
    ] satisfies VillaSpace[],
  },
  gallery: {
    eyebrow: "Villa Gallery",
    badge: "6 Photographs",
    title: "Inside Tamarind Tree Resort",
    subtitle: "Select any photograph to view full screen or swipe on mobile.",
    photos: [
      {
        id: "pool-terrace",
        src: "/images/Tamarind Tree Resort 1003547032.jpg",
        alt: "Sunlit swimming pool deck and exterior of Tamarind Tree Villa",
        caption: "Poolside Terrace & Exterior",
      },
      {
        id: "veranda-entrance",
        src: "/images/Tamarind Tree Resort 1003514504.jpg",
        alt: "Covered stone terrace entrance with tropical potted plants at Tamarind Tree Villa",
        caption: "Covered Veranda Entrance",
      },
      {
        id: "living-dining",
        src: "/images/Tamarind Tree Resort 1003514510.jpg",
        alt: "Interior living and dining area with tiled floors at Tamarind Tree Villa",
        caption: "Living & Dining Area",
      },
      {
        id: "bedroom-suite",
        src: "/images/Tamarind Tree Resort 1003514512.jpg",
        alt: "Guest bedroom with natural light and crisp bedding at Tamarind Tree Villa",
        caption: "Bedroom Suite",
      },
      {
        id: "kitchen-space",
        src: "/images/Tamarind Tree Resort 1003514514.jpg",
        alt: "Equipped kitchen and dining space at Tamarind Tree Villa",
        caption: "Kitchen & Dining Space",
      },
      {
        id: "garden-grounds",
        src: "/images/Tamarind Tree Resort 1003514505.jpg",
        alt: "Shaded tropical lawn and palm trees on the villa grounds",
        caption: "Tropical Grounds",
      },
    ] satisfies GalleryPhoto[],
  },
  attraction: {
    eyebrow: "Local Attraction",
    badge: "Ocho Rios",
    title: "Dunn’s River Falls, Ocho Rios",
    summary:
      "Jamaica’s iconic terraced waterfalls in Ocho Rios, featured alongside your stay at Tamarind Tree Resort.",
    image: {
      src: "/images/dunns-river-falls.jpg",
      alt: "Terraced limestone waterfalls and emerald pools at Dunn's River Falls in Ocho Rios, Jamaica",
      caption: "Dunn’s River Falls · Ocho Rios",
    },
    details: [
      { label: "Destination", value: "Dunn’s River Falls, Ocho Rios" },
      { label: "Distance & travel time", value: "To be confirmed" },
      { label: "Excursion schedule", value: "To be confirmed" },
      { label: "Entry & guide pricing", value: "To be confirmed" },
    ] satisfies AttractionDetail[],
    ctaLabel: "Explore upcoming services",
    ctaHref: "#coming-soon",
  },
  dayTimeline: {
    eyebrow: "A Day at the Villa",
    badge: "07:00 — 21:30",
    title: "From First Light to Quiet Evening",
    subtitle:
      "Scroll through the day or select any hour to see Tamarind Tree Resort shift from morning grounds to quiet evening rest.",
    moments: [
      {
        id: "day-0700",
        time: "07:00",
        title: "Morning on the Grounds",
        description:
          "Early daylight across the shaded green lawn and mature palms surrounding the villa.",
        src: "/images/Tamarind Tree Resort 1003514505.jpg",
        alt: "Shaded green lawn and tropical trees at Tamarind Tree Resort in morning light",
      },
      {
        id: "day-0930",
        time: "09:30",
        title: "Poolside Terrace",
        description:
          "Sunlit hours beside the pool deck and terrace framed by tropical greenery.",
        src: "/images/Tamarind Tree Resort 1003547032.jpg",
        alt: "Swimming pool terrace and villa exterior at Tamarind Tree Resort",
      },
      {
        id: "day-1300",
        time: "13:00",
        title: "Covered Veranda",
        description:
          "Midday shade along the stone-paved veranda entrance and potted palms.",
        src: "/images/Tamarind Tree Resort 1003514504.jpg",
        alt: "Covered stone terrace entrance with tropical plants",
      },
      {
        id: "day-1630",
        time: "16:30",
        title: "Living & Dining Area",
        description:
          "Step indoors to the tiled living and dining room as the afternoon cools.",
        src: "/images/Tamarind Tree Resort 1003514510.jpg",
        alt: "Indoor living and dining room at Tamarind Tree Resort",
      },
      {
        id: "day-1900",
        time: "19:00",
        title: "Kitchen & Evening Table",
        description:
          "Evening dining indoors with kitchen and table space ready for dinner.",
        src: "/images/Tamarind Tree Resort 1003514514.jpg",
        alt: "Kitchen and dining area inside Tamarind Tree Resort",
      },
      {
        id: "day-2130",
        time: "21:30",
        title: "Quiet Bedroom Suite",
        description:
          "Settle into the calm of one of the villa’s three bedrooms for the night.",
        src: "/images/Tamarind Tree Resort 1003514512.jpg",
        alt: "Guest bedroom prepared for the evening at Tamarind Tree Resort",
      },
    ] satisfies TimelineMoment[],
  },
  featureMarquee: {
    eyebrow: "Seen at Tamarind Tree Resort",
    rowOne: [
      "Swimming Pool",
      "Poolside Terrace",
      "Covered Veranda",
      "Sun Loungers",
      "Tropical Grounds",
    ],
    rowTwo: [
      "3 Bedrooms",
      "Living & Dining Area",
      "Kitchen Space",
      "Runaway Bay",
      "Private Grounds",
    ],
  },
} as const;
