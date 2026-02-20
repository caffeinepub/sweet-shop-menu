export interface Offer {
  id: string;
  title: string;
  description: string;
  details: string;
  banner: string;
  urgency?: string;
}

export const offersData: Offer[] = [
  {
    id: 'festival-discounts',
    title: 'Festival Discounts',
    description: 'Special discounts on all sweets during festive season',
    details: 'Get up to 25% off on bulk orders and gift boxes',
    banner: '/assets/generated/diwali-specials-banner.dim_800x400.png',
    urgency: 'Limited time offer - Valid till end of month'
  },
  {
    id: 'buy2get1',
    title: 'Buy 2 Get 1 Free',
    description: 'Amazing deal on selected sweets',
    details: 'Buy any 2 boxes of sweets and get 1 box free',
    banner: '/assets/generated/festive-combos-banner.dim_800x400.png',
    urgency: 'Hurry! Offer valid while stocks last'
  },
  {
    id: 'limited-edition',
    title: 'Limited Edition Flavors',
    description: 'Try our exclusive seasonal flavors',
    details: 'Rose Pista Barfi, Mango Sandesh, Chocolate Kaju Katli',
    banner: '/assets/generated/wedding-collection-banner.dim_800x400.png',
    urgency: 'Available only this season'
  }
];
