export interface RegionalSpecial {
  id: string;
  name: string;
  description: string;
  specialties: Array<{ name: string; price: number }>;
  image: string;
}

export const regionalData: RegionalSpecial[] = [
  {
    id: 'bengali-sweets',
    name: 'Bengali Sweets',
    description: 'Authentic Bengali delicacies known for their delicate texture and subtle sweetness',
    specialties: [
      { name: 'Rasgulla', price: 100 },
      { name: 'Sandesh', price: 140 },
      { name: 'Mishti Doi', price: 80 },
      { name: 'Cham Cham', price: 120 },
      { name: 'Langcha', price: 110 }
    ],
    image: '/assets/generated/bengali-sweets.dim_400x300.png'
  },
  {
    id: 'south-indian-specials',
    name: 'South Indian Specials',
    description: 'Traditional South Indian sweets with rich ghee and authentic flavors',
    specialties: [
      { name: 'Mysore Pak', price: 220 },
      { name: 'Adhirasam', price: 150 },
      { name: 'Paal Kozhukattai', price: 130 },
      { name: 'Badam Halwa', price: 280 }
    ],
    image: '/assets/generated/south-indian-specials.dim_400x300.png'
  },
  {
    id: 'rajasthani-mithai',
    name: 'Rajasthani Mithai',
    description: 'Royal Rajasthani sweets known for their richness and grandeur',
    specialties: [
      { name: 'Ghevar', price: 180 },
      { name: 'Mawa Kachori', price: 160 },
      { name: 'Balushahi', price: 140 },
      { name: 'Mohanthal', price: 200 },
      { name: 'Churma Ladoo', price: 150 }
    ],
    image: '/assets/generated/rajasthani-mithai.dim_400x300.png'
  },
  {
    id: 'maharashtrian-treats',
    name: 'Maharashtrian Treats',
    description: 'Traditional Maharashtrian sweets perfect for festivals and celebrations',
    specialties: [
      { name: 'Puran Poli', price: 120 },
      { name: 'Modak', price: 140 },
      { name: 'Shrikhand', price: 100 },
      { name: 'Karanji', price: 130 },
      { name: 'Aamras', price: 90 }
    ],
    image: '/assets/generated/maharashtrian-treats.dim_400x300.png'
  }
];
