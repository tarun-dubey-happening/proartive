export type ClassCategory = 
  | 'Kids Enrichment' 
  | 'Portfolio Prep' 
  | 'Adult Hobby' 
  | 'Craft & Specialized' 
  | 'Paint & Sip' 
  | 'Community Centers';

export interface ClassItem {
  id: string;
  title: string;
  category: ClassCategory;
  description: string;
  image: string;
  pricePerClass: number;
  pricePerMonth?: number;
  schedule: string;
  ageGroup: string;
  location: 'NYC' | 'NJ' | 'Hybrid';
  materialsIncluded: boolean;
  instructor: string;
  rating: number;
  reviewsCount: number;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  text: string;
  rating: number;
  classTaken: string;
}

export interface FilterState {
  category: ClassCategory | 'All';
  location: 'All' | 'NYC' | 'NJ' | 'Hybrid';
  maxPrice: number;
}

export interface Persona {
  id: string;
  title: string;
  description: string;
  icon: any; 
  color: string;
}

export interface PricingTier {
  title: string;
  priceRange: string;
  description: string;
  features: string[];
  recommendedFor: string;
  isPopular?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface GiftCardOption {
  id: string;
  amount: number;
  title: string;
  description: string;
  color: string;
}

export interface PartyPackage {
  id: string;
  title: string;
  price: string;
  guests: string;
  duration: string;
  description: string;
  features: string[];
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  price: number;
  image: string;
  dimensions: string;
  medium: string;
  isSold: boolean;
}

export interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  type: 'artwork' | 'class' | 'giftcard';
  details?: string;
}