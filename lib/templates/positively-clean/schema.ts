// Typed data model for the Positively Clean template.
// Shape is: what Handlebars sees when rendering template.hbs.

export type NavItem = { label: string; href: string };
export type CTA = { label: string; href: string };

export type ServiceItem = {
  title: string;
  description: string;
  iconName: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
};

export type Feature = {
  iconName: string;
  title: string;
  description: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type ContactMethod = {
  iconName: string; // "phone" | "mail" | "map-pin"
  label: string;
  value: string;
  href: string;
};

export type SocialLink = {
  iconName: string; // "facebook" | "instagram" | "linkedin"
  label: string;
  href: string;
};

export type PositivelyCleanData = {
  business: {
    name: string;
    subtitle: string; // e.g. "618"
    logoUrl: string; // empty string → render default compass mark
    phone: string; // display form
    phoneHref: string; // tel:+1...
    email: string;
    address: string;
  };
  theme: {
    primary: string; // deep navy
    primaryDark: string;
    primaryLight: string;
    accent: string; // gold
    accentDark: string;
    paper: string;
    paperLight: string;
    ink: string;
    inkMuted: string;
  };
  nav: {
    items: NavItem[];
    phoneCta: CTA;
    primaryCta: CTA;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string; // rendered in accent color
    subtext: string;
    imageUrl: string;
    primaryCta: CTA;
    secondaryCta: CTA;
  };
  services: {
    label: string;
    heading: string;
    description: string;
    items: ServiceItem[];
  };
  whyUs: {
    label: string;
    headingLine1: string;
    headingAccent: string;
    description: string;
    features: Feature[];
    stats: Stat[];
    cta: {
      heading: string;
      buttonLabel: string;
      buttonHref: string;
    };
  };
  contact: {
    label: string;
    heading: string;
    headingAccent: string;
    description: string;
    methods: ContactMethod[];
    estimateCard: {
      heading: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
    };
    hiring: {
      text: string;
      linkLabel: string;
      linkHref: string;
    };
  };
  footer: {
    description: string;
    social: SocialLink[];
    quickLinks: NavItem[];
    contactPhone: string;
    contactEmail: string;
    contactAddressLine1: string;
    contactAddressLine2: string;
    accreditations: string[];
    copyrightYear: string;
    copyrightOwner: string;
    hostedByLabel: string;
    hostedByHref: string;
  };
  seo: {
    title: string;
    description: string;
  };
};

// Form-group description. Drives the editor UI in phase 4.
export type FieldGroup = {
  id: string;
  title: string;
  description?: string;
  fields: FieldDef[];
};

export type FieldDef =
  | { kind: "text"; path: string; label: string; placeholder?: string; multiline?: boolean }
  | { kind: "color"; path: string; label: string }
  | { kind: "image"; path: string; label: string }
  | { kind: "icon"; path: string; label: string }
  | {
      kind: "repeater";
      path: string;
      label: string;
      itemLabel: string; // e.g. "Service" → rendered as "Service 1", "Service 2"
      min?: number;
      max?: number;
      itemFields: FieldDef[];
    };

export const POSITIVELY_CLEAN_FORM: FieldGroup[] = [
  {
    id: "business",
    title: "Business",
    fields: [
      { kind: "text", path: "business.name", label: "Business name" },
      { kind: "text", path: "business.subtitle", label: "Subtitle / tag" },
      { kind: "image", path: "business.logoUrl", label: "Logo (leave empty for mark)" },
      { kind: "text", path: "business.phone", label: "Phone (display)" },
      { kind: "text", path: "business.phoneHref", label: "Phone (tel: link)" },
      { kind: "text", path: "business.email", label: "Email" },
      { kind: "text", path: "business.address", label: "Address" }
    ]
  },
  {
    id: "theme",
    title: "Theme",
    fields: [
      { kind: "color", path: "theme.primary", label: "Primary (navy)" },
      { kind: "color", path: "theme.primaryDark", label: "Primary · dark" },
      { kind: "color", path: "theme.primaryLight", label: "Primary · light" },
      { kind: "color", path: "theme.accent", label: "Accent (gold)" },
      { kind: "color", path: "theme.accentDark", label: "Accent · dark" }
    ]
  },
  {
    id: "hero",
    title: "Hero",
    fields: [
      { kind: "text", path: "hero.badge", label: "Badge" },
      { kind: "text", path: "hero.headlineLine1", label: "Headline · line 1" },
      { kind: "text", path: "hero.headlineLine2", label: "Headline · line 2 (accent)" },
      { kind: "text", path: "hero.subtext", label: "Subtext", multiline: true },
      { kind: "image", path: "hero.imageUrl", label: "Hero image" },
      { kind: "text", path: "hero.primaryCta.label", label: "Primary CTA text" },
      { kind: "text", path: "hero.primaryCta.href", label: "Primary CTA link" },
      { kind: "text", path: "hero.secondaryCta.label", label: "Secondary CTA text" },
      { kind: "text", path: "hero.secondaryCta.href", label: "Secondary CTA link" }
    ]
  },
  {
    id: "services",
    title: "Services",
    fields: [
      { kind: "text", path: "services.label", label: "Section label" },
      { kind: "text", path: "services.heading", label: "Heading" },
      { kind: "text", path: "services.description", label: "Description", multiline: true },
      {
        kind: "repeater",
        path: "services.items",
        label: "Service cards",
        itemLabel: "Service",
        min: 1,
        max: 6,
        itemFields: [
          { kind: "text", path: "title", label: "Title" },
          { kind: "text", path: "description", label: "Description", multiline: true },
          { kind: "icon", path: "iconName", label: "Icon" },
          { kind: "image", path: "imageUrl", label: "Image" },
          { kind: "text", path: "ctaLabel", label: "CTA text" },
          { kind: "text", path: "ctaHref", label: "CTA link" }
        ]
      }
    ]
  },
  {
    id: "whyUs",
    title: "Why Choose Us",
    fields: [
      { kind: "text", path: "whyUs.label", label: "Section label" },
      { kind: "text", path: "whyUs.headingLine1", label: "Heading · line 1" },
      { kind: "text", path: "whyUs.headingAccent", label: "Heading · accent" },
      { kind: "text", path: "whyUs.description", label: "Description", multiline: true },
      {
        kind: "repeater",
        path: "whyUs.features",
        label: "Features",
        itemLabel: "Feature",
        min: 1,
        max: 8,
        itemFields: [
          { kind: "icon", path: "iconName", label: "Icon" },
          { kind: "text", path: "title", label: "Title" },
          { kind: "text", path: "description", label: "Description", multiline: true }
        ]
      },
      {
        kind: "repeater",
        path: "whyUs.stats",
        label: "Stats",
        itemLabel: "Stat",
        min: 1,
        max: 6,
        itemFields: [
          { kind: "text", path: "value", label: "Value" },
          { kind: "text", path: "label", label: "Label" }
        ]
      },
      { kind: "text", path: "whyUs.cta.heading", label: "CTA box heading" },
      { kind: "text", path: "whyUs.cta.buttonLabel", label: "CTA button text" },
      { kind: "text", path: "whyUs.cta.buttonHref", label: "CTA button link" }
    ]
  },
  {
    id: "contact",
    title: "Contact",
    fields: [
      { kind: "text", path: "contact.label", label: "Section label" },
      { kind: "text", path: "contact.heading", label: "Heading" },
      { kind: "text", path: "contact.headingAccent", label: "Heading · accent" },
      { kind: "text", path: "contact.description", label: "Description", multiline: true },
      {
        kind: "repeater",
        path: "contact.methods",
        label: "Contact methods",
        itemLabel: "Method",
        min: 1,
        max: 5,
        itemFields: [
          { kind: "icon", path: "iconName", label: "Icon" },
          { kind: "text", path: "label", label: "Label" },
          { kind: "text", path: "value", label: "Value" },
          { kind: "text", path: "href", label: "Link" }
        ]
      },
      { kind: "text", path: "contact.estimateCard.heading", label: "Estimate card · heading" },
      { kind: "text", path: "contact.estimateCard.description", label: "Estimate card · description", multiline: true },
      { kind: "text", path: "contact.estimateCard.buttonLabel", label: "Estimate card · button" },
      { kind: "text", path: "contact.estimateCard.buttonHref", label: "Estimate card · link" },
      { kind: "text", path: "contact.hiring.text", label: "Hiring prompt" },
      { kind: "text", path: "contact.hiring.linkLabel", label: "Hiring link text" },
      { kind: "text", path: "contact.hiring.linkHref", label: "Hiring link" }
    ]
  },
  {
    id: "footer",
    title: "Footer",
    fields: [
      { kind: "text", path: "footer.description", label: "Description", multiline: true },
      {
        kind: "repeater",
        path: "footer.social",
        label: "Social links",
        itemLabel: "Social",
        max: 4,
        itemFields: [
          { kind: "icon", path: "iconName", label: "Icon" },
          { kind: "text", path: "label", label: "Label" },
          { kind: "text", path: "href", label: "Link" }
        ]
      },
      {
        kind: "repeater",
        path: "footer.quickLinks",
        label: "Quick links",
        itemLabel: "Link",
        max: 8,
        itemFields: [
          { kind: "text", path: "label", label: "Label" },
          { kind: "text", path: "href", label: "Link" }
        ]
      },
      { kind: "text", path: "footer.copyrightYear", label: "Copyright year" },
      { kind: "text", path: "footer.copyrightOwner", label: "Copyright owner" },
      { kind: "text", path: "footer.hostedByLabel", label: "Hosted-by text" },
      { kind: "text", path: "footer.hostedByHref", label: "Hosted-by link" }
    ]
  },
  {
    id: "seo",
    title: "SEO",
    fields: [
      { kind: "text", path: "seo.title", label: "Browser title" },
      { kind: "text", path: "seo.description", label: "Meta description", multiline: true }
    ]
  }
];
