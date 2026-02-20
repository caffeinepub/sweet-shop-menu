export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  specialty: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  title: string;
  description: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: 'sweets',
    title: 'Traditional Indian Sweets',
    description: 'Authentic handcrafted sweets made with love and traditional recipes passed down through generations',
    items: [
      {
        id: 'gulab-jamun',
        name: 'Gulab Jamun',
        description: 'Soft, spongy milk-solid dumplings soaked in fragrant rose-cardamom syrup',
        image: '/assets/generated/gulab-jamun.dim_400x300.png',
        specialty: 'House Specialty',
        price: 120
      },
      {
        id: 'rasgulla',
        name: 'Rasgulla',
        description: 'Light and airy cottage cheese balls in delicate sugar syrup',
        image: '/assets/generated/rasgulla.dim_400x300.png',
        specialty: 'Bengali Classic',
        price: 100
      },
      {
        id: 'ras-malai',
        name: 'Ras Malai',
        description: 'Delicate cottage cheese patties in rich, creamy saffron-infused milk',
        image: '/assets/generated/ras-malai.dim_400x300.png',
        specialty: 'Premium Delight',
        price: 150
      }
    ]
  },
  {
    id: 'fast-food',
    title: 'Fast Food Favorites',
    description: 'Quick bites and comfort food prepared fresh with quality ingredients',
    items: [
      {
        id: 'pizza',
        name: 'Pizza',
        description: 'Freshly baked pizza with your choice of toppings and melted cheese',
        image: '/assets/generated/pizza.dim_400x300.png',
        specialty: 'Made to Order',
        price: 250
      },
      {
        id: 'burger',
        name: 'Burger',
        description: 'Juicy patty with fresh vegetables, cheese, and special sauce in a soft bun',
        image: '/assets/generated/burger.dim_400x300.png',
        specialty: 'Customer Favorite',
        price: 180
      },
      {
        id: 'sandwich',
        name: 'Sandwich',
        description: 'Multi-layered club sandwich with fresh ingredients and crispy toast',
        image: '/assets/generated/sandwich.dim_400x300.png',
        specialty: 'Fresh Daily',
        price: 120
      }
    ]
  },
  {
    id: 'drinks',
    title: 'Cold Drinks & Beverages',
    description: 'Refreshing drinks to complement your meal and beat the heat',
    items: [
      {
        id: 'cold-drinks',
        name: 'Assorted Cold Drinks',
        description: 'Wide selection of chilled beverages including sodas, juices, and traditional drinks',
        image: '/assets/generated/cold-drinks.dim_400x300.png',
        specialty: 'Always Chilled',
        price: 40
      },
      {
        id: 'lassi',
        name: 'Sweet Lassi',
        description: 'Traditional yogurt-based drink, creamy and refreshing',
        image: '/assets/generated/cold-drinks.dim_400x300.png',
        specialty: 'Traditional Recipe',
        price: 60
      },
      {
        id: 'masala-chai',
        name: 'Iced Masala Chai',
        description: 'Spiced tea served cold with a perfect blend of aromatic spices',
        image: '/assets/generated/cold-drinks.dim_400x300.png',
        specialty: 'Signature Blend',
        price: 50
      }
    ]
  },
  {
    id: 'chinese',
    title: 'Chinese Delicacies',
    description: 'Indo-Chinese fusion dishes with bold flavors and authentic taste',
    items: [
      {
        id: 'hakka-noodles',
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with vegetables and savory sauces',
        image: '/assets/generated/chinese-food.dim_400x300.png',
        specialty: 'Street Style',
        price: 140
      },
      {
        id: 'fried-rice',
        name: 'Fried Rice',
        description: 'Aromatic rice wok-tossed with vegetables and Indo-Chinese spices',
        image: '/assets/generated/chinese-food.dim_400x300.png',
        specialty: 'Chef Special',
        price: 130
      },
      {
        id: 'manchurian',
        name: 'Veg Manchurian',
        description: 'Crispy vegetable balls in tangy, spicy gravy',
        image: '/assets/generated/chinese-food.dim_400x300.png',
        specialty: 'Popular Choice',
        price: 160
      }
    ]
  }
];
