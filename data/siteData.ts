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

export interface VillaDetail {
  label: string;
  value: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const siteData = {
  brand: {
    name: "Island Stayz",
    domain: "JamaicaStayz.com",
    tagline: "Private Villa Stays in Jamaica",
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
    searchBar: {
      badge: "Display Preview",
      fields: [
        {
          id: "location",
          label: "Destination",
          placeholder: "Tamarind Tree Resort, Runaway Bay",
          icon: "location",
        },
        {
          id: "check-in",
          label: "Check-in",
          placeholder: "Select date",
          icon: "calendar",
        },
        {
          id: "check-out",
          label: "Check-out",
          placeholder: "Select date",
          icon: "calendar",
        },
      ] satisfies SearchField[],
      ctaLabel: "Check Dates",
    },
    atmosphereSlider: {
      label: "Atmosphere",
      morningLabel: "Morning",
      sunsetLabel: "Sunset",
      stages: [
        { max: 25, label: "Morning Light" },
        { max: 60, label: "Midday Sun" },
        { max: 85, label: "Golden Hour" },
        { max: 100, label: "Island Sunset" },
      ],
    },
    scrollHint: "Scroll to explore",
  },
  featuredVilla: {
    eyebrow: "Featured Villa",
    name: "Tamarind Tree Villa",
    location: "Runaway Bay, Jamaica",
    bedrooms: "3 bedrooms",
    price: "US$310 a night",
    ctaLabel: "View villa",
    ctaHref: "#gallery",
    image: {
      src: "/images/Tamarind Tree Resort 1003514520.jpg",
      alt: "Tamarind Tree Villa pool deck and tropical surroundings in Runaway Bay, Jamaica",
    },
    details: [
      { label: "Location", value: "Runaway Bay, Jamaica" },
      { label: "Accommodation", value: "3 bedrooms" },
      { label: "Nightly rate", value: "US$310 a night" },
      { label: "Bathrooms", value: "To be confirmed" },
      { label: "Maximum guests", value: "To be confirmed" },
      { label: "Check-in & check-out", value: "To be confirmed" },
      { label: "House details", value: "To be confirmed" },
    ] satisfies VillaDetail[],
  },
  gallery: {
    eyebrow: "Villa Gallery",
    title: "Inside Tamarind Tree Villa",
    subtitle: "Select any photograph to view full screen.",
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
} as const;
