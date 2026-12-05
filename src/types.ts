export interface ProductGroup {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  productCount?: number;
  highlightFeatures: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  groupSlug: string;
  botanicalName: string;
  brix: string;
  ph?: string;
  packaging: string;
  shelfLife: string;
  storageCondition: string;
  origin: string;
  description: string;
  keyFeatures: string[];
  applications: string[];
  image: string;
  isFeatured?: boolean;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  established: string;
  mission: string;
  vision: string;
  overview: string[];
  infrastructure: {
    title: string;
    description: string;
    icon: string;
  }[];
  qualityPillars: {
    title: string;
    description: string;
    icon: string;
  }[];
  certifications: {
    name: string;
    issuer: string;
    description: string;
  }[];
  clientSegments: {
    segment: string;
    description: string;
    typicalNeeds: string;
  }[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    address: string;
    facilityAddress: string;
    workingHours: string;
  };
  navigation: {
    name: string;
    path: string;
  }[];
  socials: {
    linkedin?: string;
    whatsapp: string;
  };
}
