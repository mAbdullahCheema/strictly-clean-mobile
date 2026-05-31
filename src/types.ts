export interface ImageSlot {
  id: string;
  purpose: string;
  description: string;
  fallbackLabel: string;
  suggestedImage: string;
  aspectRatio: string;
  imagePath?: string;
}

export interface DetailingPackage {
  id: string;
  name: string;
  description: string;
  carPrice: number;
  truckPrice: number;
  features: string[];
  badge?: string;
  popular?: boolean;
}

export interface Review {
  author: string;
  role: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
