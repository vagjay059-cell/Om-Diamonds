import { createClient } from "./supabase/server";
import { createAdminClient } from "./supabase/admin";
import { Diamond, DiamondFilters } from "@/types/diamond";
import { urlRegistryService } from "./urlRegistryService";

export const diamondService = {
  /**
   * Fetch diamonds with optional filters and sorting.
   */
  async getDiamonds(filters: DiamondFilters = {}): Promise<Diamond[]> {
    const supabase = await createClient();
    let query = supabase.from('diamonds').select('*, diamond_images(*)');

    // filtering
    if (filters.type?.length) query = query.in('type', filters.type);
    if (filters.shapes?.length) query = query.in('shape', filters.shapes);
    if (filters.cut?.length) query = query.in('cut', filters.cut);
    if (filters.color?.length) query = query.in('color', filters.color);
    if (filters.clarity?.length) query = query.in('clarity', filters.clarity);
    if (filters.lab?.length) query = query.in('lab', filters.lab);
    
    if (filters.price_min != null) query = query.gte('price', filters.price_min);
    if (filters.price_max != null) query = query.lte('price', filters.price_max);
    
    if (filters.carat_min != null) query = query.gte('carat', filters.carat_min);
    if (filters.carat_max != null) query = query.lte('carat', filters.carat_max);

    // Arrays in Postgres
    if (filters.category?.length) {
      query = query.overlaps('category', filters.category);
    }
    if (filters.tags?.length) {
      query = query.overlaps('tags', filters.tags);
    }

    // sorting
    switch (filters.sort) {
      case "price_desc":
        query = query.order('price', { ascending: false });
        break;
      case "carat_desc":
        query = query.order('carat', { ascending: false });
        break;
      case "newest":
        query = query.order('created_at', { ascending: false });
        break;
      case "random":
        // Fallback to newest, shuffling is handled on client-side results
        query = query.order('created_at', { ascending: false });
        break;
      default:
        query = query.order('price', { ascending: true });
    }

    const { data, error } = await query;
    if (error) {
      console.error("Error fetching diamonds:", error);
      return [];
    }

    return (data || []) as Diamond[];
  },

  /**
   * Fetch min/max ranges for price and carat based on other filters.
   */
  async getFilterRanges(filters: DiamondFilters = {}): Promise<{ 
    price: { min: number; max: number }; 
    carat: { min: number; max: number };
  }> {
    const supabase = await createClient();
    let query = supabase.from('diamonds').select('price, carat, price_max, carat_max');

    // filtering (common filters only, excluding the ranges we are calculating)
    if (filters.type?.length) query = query.in('type', filters.type);
    if (filters.shapes?.length) query = query.in('shape', filters.shapes);
    if (filters.cut?.length) query = query.in('cut', filters.cut);
    if (filters.color?.length) query = query.in('color', filters.color);
    if (filters.clarity?.length) query = query.in('clarity', filters.clarity);
    if (filters.lab?.length) query = query.in('lab', filters.lab);
    if (filters.category?.length) {
      query = query.overlaps('category', filters.category);
    }
    if (filters.tags?.length) {
      query = query.overlaps('tags', filters.tags);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return {
        price: { min: 0, max: 200000 },
        carat: { min: 0, max: 10 }
      };
    }

    const prices = data.flatMap(d => [d.price, d.price_max].filter(v => v != null) as number[]);
    const carats = data.flatMap(d => [d.carat, d.carat_max].filter(v => v != null) as number[]);

    return {
      price: { 
        min: prices.length > 0 ? Math.min(...prices) : 0, 
        max: prices.length > 0 ? Math.max(...prices) : 200000 
      },
      carat: { 
        min: carats.length > 0 ? Math.min(...carats) : 0, 
        max: carats.length > 0 ? Math.max(...carats) : 10 
      }
    };
  },

  /**
   * Fetch a single diamond by its ID.
   */
  async getDiamondById(id: string): Promise<Diamond | null> {
    const supabase = await createClient();
    const { data } = await supabase.from('diamonds').select('*').eq('id', id).single();
    return data as Diamond | null;
  },

  /**
   * Create a new diamond.
   */
  async createDiamond(data: Partial<Diamond>): Promise<Diamond> {
    const supabase = createAdminClient();
    
    // Sanitize data — remove fields not in DB schema
    const { currency, ...sanitizedData } = data as any;
    
    if (!sanitizedData.sku || sanitizedData.sku.trim() === "") {
      throw new Error("SKU is a mandatory field.");
    }

    const newDiamondPayload = {
      is_available: true,
      is_featured: false,
      ...sanitizedData,
    };

    const { data: created, error } = await supabase.from('diamonds').insert(newDiamondPayload).select('*, price_max, carat_max').single();
    
    if (error || !created) {
      console.error("Failed to create diamond in Supabase:", error);
      throw new Error(`Failed to create diamond: ${error?.message || "No data returned"}`);
    }

    if (!created.title || created.title.trim() === "") {
      const shapeName = created.shape || ""; // Assuming 'shape' exists on created object
      const caratStr = created.is_bead && created.carat_max != null
        ? `${(created.carat || 0).toFixed(2)}-${created.carat_max.toFixed(2)}`
        : (created.carat != null ? created.carat.toFixed(2) : "");
      
      const specStr = created.is_bead
        ? ""
        : `${created.color || ""} Color ${created.clarity || ""} Clarity`;

      created.title = `${caratStr} Carat ${shapeName} ${created.is_bead ? "Bead " : ""}Diamond ${specStr}`.trim();
    }

    if (created.canonical_url) {
      try {
        await urlRegistryService.register({
          slug: created.canonical_url,
          type: "product",
          entityId: created.id,
          status: "active"
        });
      } catch (registryError) {
        console.warn("Non-critical: Failed to register URL in registry:", registryError);
      }
    }

    return created as Diamond;
  },

  /**
   * Update an existing diamond.
   */
  async updateDiamond(id: string, data: Partial<Diamond>): Promise<Diamond | null> {
    const supabase = createAdminClient();

    // Sanitize data
    const { currency, ...sanitizedData } = data as any;

    const { data: updated, error } = await supabase.from('diamonds').update({
      ...sanitizedData,
      updated_at: new Date().toISOString(),
    }).eq('id', id).select().single();
    
    if (error) {
      console.error(`Failed to update diamond ${id} in Supabase:`, error);
      return null;
    }
    
    if (!updated) {
      console.warn(`No diamond found with ID ${id} to update.`);
      return null;
    }

    if (updated.canonical_url) {
      try {
        await urlRegistryService.register({
          slug: updated.canonical_url,
          type: "product",
          entityId: updated.id,
          status: "active"
        });
      } catch (registryError) {
        console.warn("Non-critical: Failed to update URL in registry:", registryError);
      }
    }

    return updated as Diamond;
  },

  /**
   * Delete a diamond.
   */
  async deleteDiamond(id: string): Promise<boolean> {
    const supabase = createAdminClient();
    const { error } = await supabase.from('diamonds').delete().eq('id', id);
    
    if (error) {
      console.error(`Failed to delete diamond ${id} from Supabase:`, error);
      return false;
    }
    
    // Cleanup URL Registry
    await urlRegistryService.deleteByEntityId(id);
    
    return true;
  },
};
