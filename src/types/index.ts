export type CategorySlug =
  | 'clothing'
  | 'bags'
  | 'footwear'
  | 'accessories'
  | 'home-lifestyle'
  | 'jewellery';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  badge?: 'New' | 'Seasonal Archive' | 'Limited';
  category: CategorySlug;
  categoryLabel: string;
  image: string;
  hoverImage?: string;
  gallery: string[];
  color: string;
  colorHex: string;
  colors: ColorOption[];
  sizes: string[];
  stockQuantity: number;
  availability: string;
  description: string;
  details: string[];
  fabricAndCare: string;
  isFeatured?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isRecommended?: boolean;
  reviews?: ProductReview[];
}

export interface CartItem {
  product: Product;
  size: string;
  color?: string;
  quantity: number;
}

export interface CategoryInfo {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  count: number;
}

export interface ClientPerspective {
  id: string;
  quote: string;
  author: string;
  location: string;
  productSlug: string;
  productName: string;
}
