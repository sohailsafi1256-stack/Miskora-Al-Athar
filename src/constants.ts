import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Misk Al Sultan',
    category: 'Attar',
    price: 85,
    description: 'A regal blend of pure white musk, Taif rose, and aged sandalwood. A scent that commands respect.',
    topNotes: ['White Musk', 'Taif Rose'],
    middleNotes: ['Amber', 'Saffron'],
    baseNotes: ['Sandalwood', 'Oud'],
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 124
  },
  {
    id: '2',
    name: 'Midnight Oud',
    category: 'Oud',
    price: 150,
    description: 'Deep, mysterious, and intoxicating. Our finest Cambodian Oud mixed with rare spices.',
    topNotes: ['Black Pepper', 'Cardamom'],
    middleNotes: ['Incense', 'Leather'],
    baseNotes: ['Cambodian Oud', 'Patchouli'],
    image: 'https://images.unsplash.com/photo-1583467875263-d50dec37a88c?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    rating: 5.0,
    reviewsCount: 89
  },
  {
    id: '3',
    name: 'Desert Rose',
    category: 'Perfume',
    price: 95,
    description: 'A contemporary take on traditional Arabian florals. Fresh, yet lingering with warmth.',
    topNotes: ['Bergamot', 'Litchi'],
    middleNotes: ['Damask Rose', 'Jasmine'],
    baseNotes: ['Vanilla', 'Musk'],
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    rating: 4.8,
    reviewsCount: 212
  },
  {
    id: '4',
    name: 'Golden Amber',
    category: 'Attar',
    price: 70,
    description: 'Warm honeyed notes of amber combined with sweet balsamic undertones.',
    topNotes: ['Sweet Amber'],
    middleNotes: ['Benzoin'],
    baseNotes: ['Vanilla Beans', 'Labdanum'],
    image: 'https://images.unsplash.com/photo-1563170351-be59c88874fa?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviewsCount: 56
  }
];

export const CATEGORIES: { label: string; value: string }[] = [
  { label: 'All Senses', value: 'All' },
  { label: 'Signature Perfumes', value: 'Perfume' },
  { label: 'Pure Attars', value: 'Attar' },
  { label: 'Royal Oud', value: 'Oud' },
  { label: 'Gift Curations', value: 'Gift Set' }
];
