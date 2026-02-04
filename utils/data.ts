import { MenuItem, MenuCategory, BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Spilling the Beans",
  address: "3801 Lake Otis Pkwy Ste 100, Anchorage, AK 99508",
  phone: "(907) 561-7923",
  hours: "Mon - Fri: 7:30 am - 4:00 pm",
  todayHours: "7:30 am - 4:00 pm",
  neighborhood: "University Area",
  priceRange: "Below Average ($)",
};

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Coffee Of The Day",
    price: "$1.50",
    description: "Freshly brewed artisan roast, rotating daily for a new experience every morning.",
    category: MenuCategory.COFFEE,
    image: "https://picsum.photos/seed/coffee1/600/400"
  },
  {
    name: "Shot In The Dark",
    price: "$3.50",
    description: "A bold wake-up call: Rich espresso shot topped with our brew of the day.",
    category: MenuCategory.COFFEE,
    image: "https://picsum.photos/seed/espresso/600/400"
  },
  {
    name: "Caffe Americano",
    price: "$2.50",
    description: "Smooth and classic. Espresso shots diluted with hot water to perfection.",
    category: MenuCategory.COFFEE,
    image: "https://picsum.photos/seed/americano/600/400"
  },
  {
    name: "Hot Tea",
    price: "$2.50",
    description: "Your choice of assorted premium herbal, green, and black tea blends.",
    category: MenuCategory.ALTERNATIVES,
    image: "https://picsum.photos/seed/tea/600/400"
  },
  {
    name: "Italian Soda",
    price: "$3.00",
    description: "Refreshing sparkling water infused with your choice of vibrant fruit syrup.",
    category: MenuCategory.ALTERNATIVES,
    image: "https://picsum.photos/seed/soda/600/400"
  },
  {
    name: "Italian Cream Soda",
    price: "$4.00",
    description: "A velvety treat. Our classic Italian soda enriched with a splash of half-and-half.",
    category: MenuCategory.ALTERNATIVES,
    image: "https://picsum.photos/seed/creamsoda/600/400"
  },
  {
    name: "Hot Fudge Sundae",
    price: "$4.95",
    description: "Decadent vanilla ice cream smothered in warm, rich hot fudge.",
    category: MenuCategory.SWEETS,
    image: "https://picsum.photos/seed/sundae/600/400"
  },
  {
    name: "Milk Shake",
    price: "$4.95",
    description: "Thick, hand-spun milkshakes available in Vanilla, Chocolate, or Strawberry.",
    category: MenuCategory.SWEETS,
    image: "https://picsum.photos/seed/milkshake/600/400"
  },
  {
    name: "Espresso Milk Shake",
    price: "$5.25",
    description: "The best of both worlds: A creamy milkshake blended with a fresh shot of espresso.",
    category: MenuCategory.SWEETS,
    image: "https://picsum.photos/seed/coffeeshake/600/400"
  },
];