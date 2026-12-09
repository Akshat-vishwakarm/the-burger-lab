export interface MenuItem {
  id: string;
  number: string;
  name: string;
  ingredients: string[];
  description: string;
  price: number | null;
  priceLabel: string;
  image: string;
  featured?: boolean;
  badge?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'double-crispy-king',
    number: '01',
    name: 'Signature Double Crispy Chicken Burger',
    ingredients: [
      'Double crispy chicken patties',
      'Fresh lettuce',
      'Juicy tomatoes',
      'Melted cheddar cheese',
      'Signature sauce',
    ],
    description:
      'Double crispy chicken patties stacked high with fresh lettuce, juicy tomatoes, melted cheddar cheese, and our signature sauce.',
    price: 499,
    priceLabel: '₹499',
    image: '/poster-frame0.webp',
    featured: true,
    badge: 'FEATURED BESTSELLER',
  },
  {
    id: 'classic-crispy',
    number: '02',
    name: 'Classic Crispy Chicken Burger',
    ingredients: ['Crispy chicken patty', 'Fresh lettuce', 'Signature sauce'],
    description:
      'A golden shatter-crisp chicken patty paired with chilled fresh lettuce and whipped signature sauce on a toasted sesame bun.',
    price: null,
    priceLabel: 'Add actual price later',
    image: '/images/classic-crispy-burger.webp',
    badge: 'ALL-DAY FAVORITE',
  },
  {
    id: 'loaded-cheese',
    number: '03',
    name: 'Loaded Cheese Burger',
    ingredients: ['Crispy chicken', 'Extra melted cheese', 'Signature sauce'],
    description:
      'Golden crispy chicken drenched in rich extra melted cheese and finished with our signature sauce for serious cheese lovers.',
    price: null,
    priceLabel: 'Add actual price later',
    image: '/images/loaded-cheese-burger.webp',
    badge: 'EXTRA CHEESY',
  },
];

export const FEATURED_BURGER = MENU_ITEMS[0];
