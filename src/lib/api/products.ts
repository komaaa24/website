import { supabase, Product, ProductWithDetails } from '../supabase';

export interface ProductFilters {
  categoryId?: string;
  countryId?: string;
  minDiscount?: number;
  maxPrice?: number;
  search?: string;
  isFeatured?: boolean;
  sortBy?: 'created_at' | 'discount_percentage' | 'price' | 'popular';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export const productsApi = {
  // Get all products with filters
  async getProducts(filters: ProductFilters = {}) {
    const {
      categoryId,
      countryId,
      minDiscount,
      maxPrice,
      search,
      isFeatured,
      sortBy = 'created_at',
      sortOrder = 'desc',
      page = 1,
      limit = 12,
    } = filters;

    let query = supabase
      .from('products')
      .select(
        `
        *,
        seller:sellers(
          id,
          company_name,
          logo_url,
          rating,
          is_verified
        ),
        category:categories(
          id,
          name,
          slug
        ),
        country:countries(
          id,
          name,
          code,
          flag_url
        )
      `,
        { count: 'exact' }
      )
      .eq('is_active', true);

    // Apply filters
    if (categoryId) query = query.eq('category_id', categoryId);
    if (countryId) query = query.eq('country_id', countryId);
    if (minDiscount) query = query.gte('discount_percentage', minDiscount);
    if (maxPrice) query = query.lte('discounted_price', maxPrice);
    if (isFeatured) query = query.eq('is_featured', true);
    
    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
    }

    // Sorting
    if (sortBy === 'price') {
      query = query.order('discounted_price', { ascending: sortOrder === 'asc' });
    } else if (sortBy === 'popular') {
      query = query.order('views_count', { ascending: false });
    } else {
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });
    }

    // Pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data, error, count } = await query;

    if (error) throw error;

    return {
      products: (data || []) as ProductWithDetails[],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit),
    };
  },

  // Get single product by ID
  async getProduct(id: string) {
    const { data, error } = await supabase
      .from('products')
      .select(
        `
        *,
        seller:sellers(
          id,
          company_name,
          description,
          logo_url,
          website_url,
          rating,
          is_verified,
          total_sales
        ),
        category:categories(*),
        country:countries(*)
      `
      )
      .eq('id', id)
      .single();

    if (error) throw error;

    // Increment view count
    await supabase.rpc('increment_product_views', { product_id: id }).catch(() => {});

    return data as ProductWithDetails;
  },

  // Create product (seller only)
  async createProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at' | 'discount_percentage' | 'views_count' | 'favorites_count' | 'sales_count'>) {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select()
      .single();

    if (error) throw error;
    return data as Product;
  },

  // Update product (seller only)
  async updateProduct(id: string, updates: Partial<Product>) {
    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Product;
  },

  // Delete product (seller only)
  async deleteProduct(id: string) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Get user's favorite products
  async getFavorites() {
    const { data, error } = await supabase
      .from('user_favorites')
      .select(
        `
        id,
        created_at,
        product:products(
          *,
          seller:sellers(
            id,
            company_name,
            logo_url,
            rating
          ),
          category:categories(
            id,
            name,
            slug
          )
        )
      `
      );

    if (error) throw error;
    return data;
  },

  // Add to favorites
  async addToFavorites(productId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { error } = await supabase
      .from('user_favorites')
      .insert({ user_id: user.id, product_id: productId });

    if (error) throw error;
  },

  // Remove from favorites
  async removeFromFavorites(productId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { error } = await supabase
      .from('user_favorites')
      .delete()
      .match({ user_id: user.id, product_id: productId });

    if (error) throw error;
  },

  // Check if product is favorited
  async isFavorited(productId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data, error } = await supabase
      .from('user_favorites')
      .select('id')
      .match({ user_id: user.id, product_id: productId })
      .single();

    if (error) return false;
    return !!data;
  },
};
