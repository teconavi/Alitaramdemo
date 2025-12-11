export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  longDescription: string;
  priceRange: string;
  features: string[];
  imageUrl: string;
  useCases: string[];
  specs: Record<string, string>;
}

export enum CategoryId {
  MOBILITY = 'mobility',
  SUPPORTS = 'supports',
  COMPRESSION = 'compression',
  BATHROOM = 'bathroom',
  URBAN_POLES = 'urban-poles',
}

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  imageUrl: string;
}

export interface ConsultationFormData {
  // Step 1: Contact
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  province: string;
  
  // Step 2: User Info
  ageRange: string;
  condition: string;
  mobilityLevel: string;
  
  // Step 3: Product Context
  usageContext: string[];
  height: string;
  weight: string;
  notes: string;
  referringProduct?: string;
}

export type Province = 'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT';