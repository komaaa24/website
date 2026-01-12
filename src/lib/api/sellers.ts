import { supabase, Seller } from '../supabase';

export const sellersApi = {
  // Get seller by user ID
  async getSellerByUserId(userId: string) {
    const { data, error } = await supabase
      .from('sellers')
      .select('*, country:countries(*)')
      .eq('user_id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw error;
    }

    return data;
  },

  // Create seller profile
  async createSeller(seller: Omit<Seller, 'id' | 'created_at' | 'updated_at' | 'is_approved' | 'is_verified' | 'total_sales' | 'rating'>) {
    const { data, error } = await supabase
      .from('sellers')
      .insert(seller)
      .select()
      .single();

    if (error) throw error;

    // Update user role to seller
    await supabase
      .from('user_profiles')
      .update({ role: 'seller' })
      .eq('id', seller.user_id);

    return data as Seller;
  },

  // Update seller profile
  async updateSeller(id: string, updates: Partial<Seller>) {
    const { data, error } = await supabase
      .from('sellers')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Seller;
  },

  // Get seller products
  async getSellerProducts(sellerId: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('seller_id', sellerId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Get all sellers (for admin)
  async getAllSellers(filters: { isApproved?: boolean } = {}) {
    let query = supabase
      .from('sellers')
      .select('*, country:countries(*), user:user_profiles(email, username)')
      .order('created_at', { ascending: false });

    if (filters.isApproved !== undefined) {
      query = query.eq('is_approved', filters.isApproved);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Approve seller (admin only)
  async approveSeller(sellerId: string) {
    const { data, error } = await supabase
      .from('sellers')
      .update({ is_approved: true })
      .eq('id', sellerId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
