export type Theme = {
  blue: string;
  blueDark: string;
  blueDeep: string;
  orange: string;
  orangeDark: string;
  ink: string;
  mist: string;
  sand: string;
};

export type Copy = {
  schemaType: string;
  areaServed: string[];
  aboutSeo: string;
  ctaTitle: string;
  ctaText: string;
  servicesTitle: string;
  servicesText: string;
  servicesSeo: string;
  servicesHeroTitle: string;
  servicesHeroText: string;
  projectsTitle: string;
  projectsSeo: string;
  projectsHeroTitle: string;
  projectsHeroText: string;
};

export type Strength = { icon: string; title: string; text: string };

export type Side = { label: string; role: string; items: string[] };

export type SiteConfig = {
  key: string;
  name: string;
  logoShape?: string;
  copy: Copy;
  decor?: string;
  tagline: string;
  description: string;
  keywords: string[];
  address: { street: string; city: string; country: string; countryCode: string };
  contact: { phone: string; whatsapp: string; email: string };
  social: { facebook: string; linkedin: string };
  theme: Theme;
  hero: { visual: string; badge?: string; eyebrow: string; title: string; subtitle: string; primaryCta: string; secondaryCta: string };
  stats: { value: string; label: string }[];
  about: { photoHome?: number; photoPage?: number; intro: string[]; missionLabel: string; mission: string; strengths: Strength[] };
  complementarity: { title: string; text: string; left: Side; right: Side };
  legal: {
    companyName: string;
    legalForm: string;
    registration: string;
    headOffice: string;
    publisher: string;
    host: string;
  };
};

export type Service = { id: string; icon: string; title: string; summary: string; details: string[] };
export type Project = { id: string; title: string; location: string; category: string; summary: string };
export type Partner = { name: string; role: string; logo: string };
export type Partners = { references: Partner[]; suppliers: Partner[] };
export type GalleryItem = { image: string; width: number; height: number; alt: string; caption: string };

export type SiteBundle = {
  site: SiteConfig;
  services: Service[];
  projects: Project[];
  partners: Partners;
  gallery: GalleryItem[];
};
