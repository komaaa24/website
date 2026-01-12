import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

// Database Types
export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'seller' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Country {
  id: string;
  name: string;
  code: string;
  flag_url: string | null;
  created_at: string;
}

export interface Seller {
  id: string;
  user_id: string;
  company_name: string;
  description: string | null;
  logo_url: string | null;
  website_url: string | null;
  country_id: string | null;
  is_approved: boolean;
  is_verified: boolean;
  total_sales: number;
  rating: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  seller_id: string;
  category_id: string | null;
  country_id: string | null;
  title: string;
  description: string | null;
  images: string[];
  original_price: number;
  discounted_price: number;
  discount_percentage: number;
  stock_quantity: number;
  discount_expires_at: string | null;
  is_active: boolean;
  is_featured: boolean;
  views_count: number;
  favorites_count: number;
  sales_count: number;
  created_at: string;
  updated_at: string;
}

export interface UserFavorite {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

// Extended types with relations
export interface ProductWithDetails extends Product {
  seller?: Seller;
  category?: Category;
  country?: Country;
  is_favorited?: boolean;
}
