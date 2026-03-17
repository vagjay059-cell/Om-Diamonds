import { createClient } from "../supabase/client";
import { createAdminClient } from "../supabase/admin";

export interface Currency {
  id: string;
  code: string;
  symbol: string;
  rate: number;
  flag_url: string;
  is_active: boolean;
  is_default: boolean;
}

export const cmsCurrencyService = {
  /**
   * Fetch all active currencies for the storefront
   * Automatically refreshes rates if they are older than 10 hours
   */
  async getActiveCurrencies(): Promise<Currency[]> {
    const supabase = await createClient();
    
    // Check if we need to refresh rates (any active currency updated > 10h ago)
    const tenHoursAgo = new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString();
    const { data: staleData } = await supabase
      .from('currencies')
      .select('updated_at')
      .eq('is_active', true)
      .lt('updated_at', tenHoursAgo)
      .limit(1);

    if (staleData && staleData.length > 0) {
      console.log("Stale currency rates detected, refreshing...");
      await this.refreshCurrencyRates();
    }

    const { data, error } = await supabase
      .from('currencies')
      .select('*')
      .eq('is_active', true)
      .order('code', { ascending: true });

    if (error) {
      console.error("Error fetching active currencies:", error);
      return [];
    }
    return data as Currency[];
  },

  /**
   * Refresh all conversion rates from external API
   */
  async refreshCurrencyRates(): Promise<boolean> {
    const supabase = await createClient(); // Use public client for reading
    const { data: currencies, error } = await supabase
      .from('currencies')
      .select('id, code');
    
    if (error || !currencies) return false;

    const { fetchCurrencyDetails } = await import("./currencyUtils");
    const adminSupabase = createAdminClient();

    for (const c of currencies) {
      const details = await fetchCurrencyDetails(c.code);
      if (details.rate) {
        await adminSupabase
          .from('currencies')
          .update({ 
            rate: details.rate,
            updated_at: new Date().toISOString()
          })
          .eq('id', c.id);
      }
    }
    return true;
  },

  /**
   * Fetch all currencies for admin management
   */
  async getAllCurrencies(): Promise<Currency[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('currencies')
      .select('*')
      .order('code', { ascending: true });

    if (error) {
      console.error("Error fetching all currencies:", error);
      return [];
    }
    return data as Currency[];
  },

  /**
   * Update or create a currency
   */
  async upsertCurrency(currency: Partial<Currency>): Promise<Currency | null> {
    const supabase = createAdminClient();
    
    if (currency.is_default) {
      // If setting this as default, unset others first
      await supabase.from('currencies').update({ is_default: false }).neq('code', currency.code || '');
    }

    const toUpsert = { ...currency, updated_at: new Date().toISOString() };
    if (!toUpsert.id) delete toUpsert.id;

    const { data, error } = await supabase
      .from('currencies')
      .upsert(toUpsert)
      .select()
      .single();

    if (error) {
      console.error("Error upserting currency:", error);
      return null;
    }
    return data as Currency;
  },

  /**
   * Delete a currency
   */
  async deleteCurrency(id: string): Promise<boolean> {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from('currencies')
      .delete()
      .eq('id', id);

    if (error) {
      console.error("Error deleting currency:", error);
      return false;
    }
    return true;
  }
};
