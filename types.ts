export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  category: MenuCategory;
  image: string;
}

export enum MenuCategory {
  COFFEE = 'Coffee Drinks',
  ALTERNATIVES = 'Coffee Alternatives',
  SWEETS = 'Ice Cream & Yogurt',
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  hours: string;
  todayHours: string;
  neighborhood: string;
  priceRange: string;
}