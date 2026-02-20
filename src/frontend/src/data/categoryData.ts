export interface Category {
  id: string;
  name: string;
  description: string;
  examples: string[];
  thumbnail: string;
}

export const categoryData: Category[] = [
  {
    id: 'milk-sweets',
    name: 'Milk Sweets',
    description: 'Delicate sweets made from fresh milk and cottage cheese',
    examples: ['Rasgulla', 'Rasmalai', 'Sandesh', 'Cham Cham'],
    thumbnail: '/assets/generated/milk-sweets-thumb.dim_200x200.png'
  },
  {
    id: 'dry-fruit-sweets',
    name: 'Dry Fruit Sweets',
    description: 'Premium sweets enriched with cashews, almonds, and pistachios',
    examples: ['Kaju Katli', 'Badam Barfi', 'Pista Roll', 'Anjeer Barfi'],
    thumbnail: '/assets/generated/dry-fruit-sweets-thumb.dim_200x200.png'
  },
  {
    id: 'ladoo-collection',
    name: 'Ladoo Collection',
    description: 'Traditional round sweets perfect for celebrations',
    examples: ['Besan Ladoo', 'Motichoor Ladoo', 'Rava Ladoo', 'Coconut Ladoo'],
    thumbnail: '/assets/generated/ladoo-collection-thumb.dim_200x200.png'
  },
  {
    id: 'halwa-specials',
    name: 'Halwa Specials',
    description: 'Rich, aromatic halwas made with traditional recipes',
    examples: ['Gajar Halwa', 'Moong Dal Halwa', 'Sooji Halwa', 'Badam Halwa'],
    thumbnail: '/assets/generated/halwa-specials-thumb.dim_200x200.png'
  },
  {
    id: 'sugar-free-sweets',
    name: 'Sugar-Free Sweets',
    description: 'Guilt-free indulgence for health-conscious sweet lovers',
    examples: ['Sugar-Free Kaju Katli', 'Sugar-Free Barfi', 'Sugar-Free Ladoo'],
    thumbnail: '/assets/generated/sugar-free-sweets-thumb.dim_200x200.png'
  },
  {
    id: 'vegan-options',
    name: 'Vegan Options',
    description: 'Plant-based sweets without compromising on taste',
    examples: ['Vegan Barfi', 'Coconut Ladoo', 'Dates Roll', 'Dry Fruit Chikki'],
    thumbnail: '/assets/generated/vegan-sweets-thumb.dim_200x200.png'
  }
];
