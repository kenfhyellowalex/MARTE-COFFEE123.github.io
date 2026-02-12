export enum AppSection {
  HOME = 'HOME',
  COFFEE = 'COFFEE',
  MINIMART = 'MINIMART',
  RESTAURANT = 'RESTAURANT',
  CHECKOUT = 'CHECKOUT'
}

export enum ProductCategory {
  DRINK = 'drink',
  FOOD = 'food',
  GROCERY = 'grocery',
  ESSENTIAL = 'essential'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  section: AppSection;
  rating?: number;
  prepTime?: string; // e.g. "5-10 min"
  calories?: number;
  popular?: boolean;
}

export interface CartItem extends Product {
  cartId: string;
  quantity: number;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestedProducts?: Product[];
}