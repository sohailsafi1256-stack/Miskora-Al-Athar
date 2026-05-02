export interface Product {
  id: string;
  name: string;
  category: 'Perfume' | 'Attar' | 'Oud' | 'Gift Set';
  price: number;
  description: string;
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  image: string;
  isFeatured?: boolean;
  rating: number;
  reviewsCount: number;
}

export type Category = 'All' | 'Perfume' | 'Attar' | 'Oud' | 'Gift Set';
