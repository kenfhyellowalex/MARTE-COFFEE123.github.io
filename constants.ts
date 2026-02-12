import { AppSection, Product, ProductCategory } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // --- COFFEE SHOP ---
  {
    id: 'c1',
    name: 'Caramel Macchiato',
    description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle.',
    price: 4.50,
    category: ProductCategory.DRINK,
    image: 'https://picsum.photos/400/400?random=1',
    section: AppSection.COFFEE,
    rating: 4.8,
    prepTime: '3-5 min',
    popular: true
  },
  {
    id: 'c2',
    name: 'Iced Americano',
    description: 'Espresso shots topped with cold water to produce a light layer of crema, then served over ice.',
    price: 3.25,
    category: ProductCategory.DRINK,
    image: 'https://picsum.photos/400/400?random=2',
    section: AppSection.COFFEE,
    rating: 4.5,
    prepTime: '2 min'
  },
  {
    id: 'c3',
    name: 'Matcha Green Tea Latte',
    description: 'Smooth and creamy matcha sweetened just right and served with steamed milk.',
    price: 5.25,
    category: ProductCategory.DRINK,
    image: 'https://picsum.photos/400/400?random=3',
    section: AppSection.COFFEE,
    rating: 4.9,
    prepTime: '4-6 min',
    popular: true
  },
  {
    id: 'c4',
    name: 'Blueberry Muffin',
    description: 'Soft, moist muffin bursting with fresh blueberries and a crumb topping.',
    price: 3.00,
    category: ProductCategory.FOOD,
    image: 'https://picsum.photos/400/400?random=4',
    section: AppSection.COFFEE,
    rating: 4.3,
    prepTime: 'Instant'
  },

  // --- RESTAURANT ---
  {
    id: 'r1',
    name: 'Truffle Mushroom Risotto',
    description: 'Creamy arborio rice cooked with wild mushrooms, parmesan cheese, and truffle oil.',
    price: 18.00,
    category: ProductCategory.FOOD,
    image: 'https://picsum.photos/600/400?random=5',
    section: AppSection.RESTAURANT,
    rating: 4.9,
    prepTime: '20-25 min',
    popular: true,
    calories: 650
  },
  {
    id: 'r2',
    name: 'Grilled Salmon',
    description: 'Fresh atlantic salmon grilled to perfection, served with asparagus and lemon butter sauce.',
    price: 22.50,
    category: ProductCategory.FOOD,
    image: 'https://picsum.photos/600/400?random=6',
    section: AppSection.RESTAURANT,
    rating: 4.7,
    prepTime: '15-20 min',
    calories: 520
  },
  {
    id: 'r3',
    name: 'Wagyu Beef Burger',
    description: 'Premium Wagyu beef patty, aged cheddar, caramelized onions, and secret sauce on a brioche bun.',
    price: 19.00,
    category: ProductCategory.FOOD,
    image: 'https://picsum.photos/600/400?random=7',
    section: AppSection.RESTAURANT,
    rating: 4.8,
    prepTime: '15 min',
    calories: 850
  },
  {
    id: 'r4',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce, garlic croutons, parmesan cheese, and house-made dressing.',
    price: 12.00,
    category: ProductCategory.FOOD,
    image: 'https://picsum.photos/600/400?random=8',
    section: AppSection.RESTAURANT,
    rating: 4.2,
    prepTime: '10 min',
    calories: 320
  },

  // --- MINIMART ---
  {
    id: 'm1',
    name: 'Organic Bananas (Bunch)',
    description: 'Fresh organic bananas, approx 1kg.',
    price: 2.99,
    category: ProductCategory.GROCERY,
    image: 'https://picsum.photos/300/300?random=9',
    section: AppSection.MINIMART,
    rating: 4.5
  },
  {
    id: 'm2',
    name: 'Almond Milk (1L)',
    description: 'Unsweetened vanilla almond milk.',
    price: 4.50,
    category: ProductCategory.GROCERY,
    image: 'https://picsum.photos/300/300?random=10',
    section: AppSection.MINIMART,
    rating: 4.6
  },
  {
    id: 'm3',
    name: 'Sourdough Bread',
    description: 'Artisan baked sourdough loaf.',
    price: 5.50,
    category: ProductCategory.GROCERY,
    image: 'https://picsum.photos/300/300?random=11',
    section: AppSection.MINIMART,
    rating: 4.8,
    popular: true
  },
  {
    id: 'm4',
    name: 'Dish Soap',
    description: 'Lemon scented grease fighting dish soap.',
    price: 3.20,
    category: ProductCategory.ESSENTIAL,
    image: 'https://picsum.photos/300/300?random=12',
    section: AppSection.MINIMART,
    rating: 4.1
  },
  {
    id: 'm5',
    name: 'Potato Chips',
    description: 'Classic salted potato chips, party size.',
    price: 4.00,
    category: ProductCategory.GROCERY,
    image: 'https://picsum.photos/300/300?random=13',
    section: AppSection.MINIMART,
    rating: 4.4
  }
];