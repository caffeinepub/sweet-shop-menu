export interface BestSellerItem {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  price: number;
}

export interface BestSellersSection {
  id: string;
  title: string;
  items: BestSellerItem[];
}

export const bestSellersData: BestSellersSection[] = [
  {
    id: 'most-loved',
    title: 'Most Loved',
    items: [
      {
        id: 'gulab-jamun-bestseller',
        name: 'Gulab Jamun',
        description: 'Soft, spongy milk-solid dumplings soaked in fragrant rose-cardamom syrup',
        image: '/assets/generated/gulab-jamun.dim_400x300.png',
        rating: 4.9,
        reviewCount: 1247,
        badge: 'Customer Favorite',
        price: 120
      },
      {
        id: 'rasgulla-bestseller',
        name: 'Rasgulla',
        description: 'Light and airy cottage cheese balls in delicate sugar syrup',
        image: '/assets/generated/rasgulla.dim_400x300.png',
        rating: 4.8,
        reviewCount: 982,
        badge: 'Top Rated',
        price: 100
      },
      {
        id: 'ras-malai-bestseller',
        name: 'Ras Malai',
        description: 'Delicate cottage cheese patties in rich, creamy saffron-infused milk',
        image: '/assets/generated/ras-malai.dim_400x300.png',
        rating: 4.9,
        reviewCount: 1156,
        badge: 'Premium Choice',
        price: 150
      }
    ]
  },
  {
    id: 'trending-now',
    title: 'Trending Now',
    items: [
      {
        id: 'kaju-katli-trending',
        name: 'Kaju Katli',
        description: 'Premium cashew fudge with silver leaf garnish',
        image: '/assets/generated/dry-fruit-sweets-thumb.dim_200x200.png',
        rating: 4.8,
        reviewCount: 756,
        badge: '🔥 Hot',
        price: 400
      },
      {
        id: 'motichoor-ladoo-trending',
        name: 'Motichoor Ladoo',
        description: 'Tiny pearl-like boondi balls formed into perfect spheres',
        image: '/assets/generated/ladoo-collection-thumb.dim_200x200.png',
        rating: 4.7,
        reviewCount: 634,
        badge: '📈 Rising',
        price: 180
      },
      {
        id: 'gajar-halwa-trending',
        name: 'Gajar Halwa',
        description: 'Rich carrot pudding with ghee, milk, and dry fruits',
        image: '/assets/generated/halwa-specials-thumb.dim_200x200.png',
        rating: 4.8,
        reviewCount: 892,
        badge: '⭐ Popular',
        price: 200
      }
    ]
  },
  {
    id: 'staff-picks',
    title: 'Staff Picks',
    items: [
      {
        id: 'sandesh-staff',
        name: 'Sandesh',
        description: 'Bengali delicacy made from fresh cottage cheese',
        image: '/assets/generated/bengali-sweets.dim_400x300.png',
        rating: 4.9,
        reviewCount: 543,
        badge: "Chef's Choice",
        price: 140
      },
      {
        id: 'peda-staff',
        name: 'Peda',
        description: 'Traditional milk-based sweet with cardamom flavor',
        image: '/assets/generated/milk-sweets-thumb.dim_200x200.png',
        rating: 4.7,
        reviewCount: 421,
        badge: 'Staff Favorite',
        price: 160
      },
      {
        id: 'mysore-pak-staff',
        name: 'Mysore Pak',
        description: 'South Indian specialty with ghee and gram flour',
        image: '/assets/generated/south-indian-specials.dim_400x300.png',
        rating: 4.8,
        reviewCount: 678,
        badge: 'Recommended',
        price: 220
      }
    ]
  }
];
