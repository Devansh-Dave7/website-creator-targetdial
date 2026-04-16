import type { PositivelyCleanData } from "./schema";

// Generic placeholder values — NOT a specific client's data.
// At project-creation time, business.name is overridden with whatever
// the user typed into "+ New Site" so the editor opens personalized.
// Colors, section labels, CTA copy, and the overall structure are kept
// since they are universal for a cleaning business.
export const POSITIVELY_CLEAN_DEFAULTS: PositivelyCleanData = {
  business: {
    name: "Your Business Name",
    subtitle: "CO",
    logoUrl: "",
    phone: "(555) 123-4567",
    phoneHref: "tel:+15551234567",
    email: "hello@yourbusiness.com",
    address: "123 Main Street, Your City, ST 00000"
  },
  theme: {
    primary: "#0f1d3a",
    primaryDark: "#0a1428",
    primaryLight: "#1a2d55",
    accent: "#f5a623",
    accentDark: "#d98e12",
    paper: "#f6f3ee",
    paperLight: "#ffffff",
    ink: "#0f1d3a",
    inkMuted: "#5a6475"
  },
  nav: {
    items: [
      { label: "Services", href: "#services" },
      { label: "About Us", href: "#why-us" },
      { label: "Contact", href: "#contact" },
      { label: "Hiring", href: "#contact" }
    ],
    phoneCta: { label: "(555) 123-4567", href: "tel:+15551234567" },
    primaryCta: { label: "Free Estimate", href: "#contact" }
  },
  hero: {
    badge: "Locally Owned & Operated",
    headlineLine1: "Sparkling Clean Spaces",
    headlineLine2: "for Every Room.",
    subtext:
      "Professional cleaning services for homes and businesses. Screened, background-checked technicians. Fully bonded and insured for your peace of mind.",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    primaryCta: { label: "Get Your Free Estimate", href: "#contact" },
    secondaryCta: { label: "Call Us Now", href: "tel:+15551234567" }
  },
  services: {
    label: "Our Services",
    heading: "Professional Cleaning for Every Space",
    description:
      "From offices to homes, we deliver spotless results with our experienced, background-checked team.",
    items: [
      {
        title: "Commercial Cleaning",
        description:
          "Keep your workspace spotless and your team focused. We handle offices, retail, and commercial properties — scheduled around your business hours so operations never skip a beat.",
        iconName: "lock",
        imageUrl:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
        ctaLabel: "Get a Quote",
        ctaHref: "#contact"
      },
      {
        title: "Residential Cleaning",
        description:
          "Come home to a place that feels brand new. Weekly, biweekly, or one-time deep cleans — tailored to your household and handled by a trusted, consistent team.",
        iconName: "home",
        imageUrl:
          "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
        ctaLabel: "Get a Quote",
        ctaHref: "#contact"
      },
      {
        title: "Move-In / Move-Out",
        description:
          "Leaving a rental or prepping a listing? We'll return the space to spotless — floors, baseboards, cabinets, appliances, the works — so you can hand over the keys with confidence.",
        iconName: "sparkles",
        imageUrl:
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
        ctaLabel: "Get a Quote",
        ctaHref: "#contact"
      }
    ]
  },
  whyUs: {
    label: "Why Choose Us",
    headingLine1: "Trusted Cleaning",
    headingAccent: "Professionals",
    description:
      "A professional cleaning company that takes pride in delivering exceptional results. Every team member is carefully vetted and trained to ensure your space receives the care it deserves.",
    features: [
      {
        iconName: "shield-check",
        title: "Background Checked",
        description:
          "Every technician passes a thorough background check before stepping into your space."
      },
      {
        iconName: "shield",
        title: "Fully Bonded & Insured",
        description:
          "Complete peace of mind with full coverage on every service we provide."
      },
      {
        iconName: "map-pin",
        title: "Locally Owned",
        description:
          "Independently owned and operated — your neighbors, not a faceless franchise."
      },
      {
        iconName: "calendar",
        title: "Flexible Scheduling",
        description:
          "Evenings, weekends, one-time or recurring — we work around your schedule."
      }
    ],
    stats: [
      { value: "500+", label: "Happy Clients" },
      { value: "100%", label: "Satisfaction" },
      { value: "24/7", label: "Availability" },
      { value: "5★", label: "Rated Service" }
    ],
    cta: {
      heading: "Ready to experience the difference?",
      buttonLabel: "Get Your Free Quote",
      buttonHref: "#contact"
    }
  },
  contact: {
    label: "Get in Touch",
    heading: "Ready for a",
    headingAccent: "Cleaner Space?",
    description:
      "Contact us today for a free estimate — we're here to help make your space feel brand new.",
    methods: [
      {
        iconName: "phone",
        label: "Call Us",
        value: "(555) 123-4567",
        href: "tel:+15551234567"
      },
      {
        iconName: "mail",
        label: "Email Us",
        value: "hello@yourbusiness.com",
        href: "mailto:hello@yourbusiness.com"
      },
      {
        iconName: "map-pin",
        label: "Office Location",
        value: "123 Main Street, Your City, ST",
        href: "https://maps.google.com/?q=123+Main+Street"
      }
    ],
    estimateCard: {
      heading: "Get Your Free Estimate Today",
      description:
        "Click below to request a free, no-obligation quote for your cleaning needs. We'll get back to you within 24 hours.",
      buttonLabel: "Request Free Estimate",
      buttonHref: "#"
    },
    hiring: {
      text: "Interested in joining our team?",
      linkLabel: "We're Hiring! Apply Now",
      linkHref: "#"
    }
  },
  footer: {
    description:
      "Professional cleaning services for homes and businesses. Locally owned and operated, serving your community with pride.",
    social: [
      { iconName: "facebook", label: "Facebook", href: "#" },
      { iconName: "instagram", label: "Instagram", href: "#" }
    ],
    quickLinks: [
      { label: "Services", href: "#services" },
      { label: "About Us", href: "#why-us" },
      { label: "Contact", href: "#contact" },
      { label: "Careers", href: "#" },
      { label: "Privacy Policy", href: "#" }
    ],
    contactPhone: "(555) 123-4567",
    contactEmail: "hello@yourbusiness.com",
    contactAddressLine1: "123 Main Street",
    contactAddressLine2: "Your City, ST 00000",
    accreditations: ["BBB Accredited Business", "Locally Owned & Operated"],
    copyrightYear: "2026",
    copyrightOwner: "Your Business, LLC",
    hostedByLabel: "BigZ.media",
    hostedByHref: "#"
  },
  seo: {
    title: "Your Business · Professional Cleaning Services",
    description:
      "Professional cleaning services for homes and businesses. Screened, bonded, and insured technicians serving your local area."
  }
};
