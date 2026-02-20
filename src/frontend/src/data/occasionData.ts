export interface Occasion {
  id: string;
  name: string;
  description: string;
  banner: string;
}

export const occasionData: Occasion[] = [
  {
    id: 'diwali-specials',
    name: 'Diwali Specials',
    description: 'Celebrate the festival of lights with our exclusive Diwali sweet boxes and hampers',
    banner: '/assets/generated/diwali-specials-banner.dim_800x400.png'
  },
  {
    id: 'wedding-collection',
    name: 'Wedding Collection',
    description: 'Elegant sweet boxes and gift hampers perfect for wedding celebrations',
    banner: '/assets/generated/wedding-collection-banner.dim_800x400.png'
  },
  {
    id: 'corporate-gifting',
    name: 'Corporate Gifting',
    description: 'Premium gift boxes ideal for corporate events and client appreciation',
    banner: '/assets/generated/corporate-gifting-banner.dim_800x400.png'
  },
  {
    id: 'birthday-hampers',
    name: 'Birthday Hampers',
    description: 'Make birthdays special with our curated sweet hampers and gift boxes',
    banner: '/assets/generated/birthday-hampers-banner.dim_800x400.png'
  },
  {
    id: 'festive-combos',
    name: 'Festive Combos',
    description: 'Special combo packs for all festive occasions and celebrations',
    banner: '/assets/generated/festive-combos-banner.dim_800x400.png'
  }
];
