// ===== Product Types =====
export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
  blurDataURL?: string;
}

export interface ProductVariant {
  size: string;
  color: string;
  colorHex: string;
  stock: number;
  sku: string;
  price?: number;
}

export interface ProductSEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface RatingSummary {
  average: number;
  count: number;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  richDescription?: string;
  sku: string;
  basePrice: number;
  salePrice?: number;
  discount?: number;
  category: Category;
  subCategory?: string;
  images: ProductImage[];
  variants: ProductVariant[];
  fabric?: string;
  occasion?: string[];
  careInstructions?: string;
  pattern?: string;
  tags: string[];
  ratingSummary: RatingSummary;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  seo?: ProductSEO;
  status: 'active' | 'draft' | 'archived';
  createdAt: string;
  updatedAt: string;
}

// ===== Category Types =====
export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: { url: string; alt: string };
  parentCategory?: string;
  order: number;
  isActive: boolean;
}

// ===== User Types =====
export interface Address {
  _id?: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'admin';
  addresses: Address[];
  wishlist: string[];
  isVerified: boolean;
  createdAt: string;
}

// ===== Cart Types =====
export interface CartItem {
  _id?: string;
  product: Product;
  variant: {
    size: string;
    color: string;
    colorHex: string;
  };
  quantity: number;
  price: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

// ===== Order Types =====
export interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  image: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
}

export interface OrderPayment {
  method: 'razorpay' | 'stripe' | 'cod';
  transactionId?: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  gateway?: string;
}

export interface OrderPricing {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

export type OrderStatus = 'placed' | 'confirmed' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled' | 'returned';

export interface StatusHistoryEntry {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface Order {
  _id: string;
  orderId: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress?: Address;
  payment: OrderPayment;
  coupon?: { code: string; discount: number };
  pricing: OrderPricing;
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  trackingNumber?: string;
  estimatedDelivery?: string;
  deliveryPartner?: string;
  createdAt: string;
  updatedAt: string;
}

// ===== Review Types =====
export interface Review {
  _id: string;
  productId: string;
  userId: { _id: string; name: string; avatar?: string };
  rating: number;
  title: string;
  body: string;
  images?: { url: string; alt: string }[];
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  createdAt: string;
}

// ===== Banner Types =====
export interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  image: { url: string; alt: string };
  mobileImage?: { url: string; alt: string };
  link: string;
  buttonText?: string;
  position: 'hero' | 'promotional' | 'category';
  order: number;
  isActive: boolean;
}

// ===== Coupon Types =====
export interface Coupon {
  _id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  isActive: boolean;
}

// ===== Blog Types =====
export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: { url: string; alt: string };
  author: string;
  tags: string[];
  category: string;
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
}

// ===== API Response Types =====
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ===== Filter Types =====
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  occasions?: string[];
  fabrics?: string[];
  sort?: 'newest' | 'price_asc' | 'price_desc' | 'rating' | 'popular';
  page?: number;
  limit?: number;
  search?: string;
}
