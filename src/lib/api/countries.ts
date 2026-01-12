import { supabase, Country } from '../supabase';

export const countriesApi = {
  // Get all countries
  async getCountries() {
    const { data, error } = await supabase
      .from('countries')
      .select('*')
      .order('name');

    if (error) throw error;
    return data as Country[];
  },

  // Get country by code
  async getCountryByCode(code: string) {
    const { data, error } = await supabase
      .from('countries')
      .select('*')
      .eq('code', code)
      .single();

    if (error) throw error;
    return data as Country;
  },
};
