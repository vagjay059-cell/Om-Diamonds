import { readJsonFile, writeJsonFile } from "../localJsonStore";
import { Diamond, DiamondFilters, DiamondType, DiamondCategory, DiamondShape } from "@/types/diamond";
import { urlRegistryService } from "../urlRegistryService";
import { createClient } from "@/lib/supabase/server";

const DIAMONDS_FILE = "diamonds.json";
const TYPES_FILE = "diamond_types.json";
const CATEGORIES_FILE = "diamond_categories.json";

export const cmsDiamondService = {
  // --- Diamonds ---
  async getDiamonds(filters: DiamondFilters = {}): Promise<Diamond[]> {
    let diamonds = readJsonFile<Diamond[]>(DIAMONDS_FILE, []);

    if (filters.type?.length) {
      diamonds = diamonds.filter((d) => filters.type?.includes(d.type));
    }
    if (filters.category?.length) {
      diamonds = diamonds.filter((d) => 
        Array.isArray(d.category) && d.category.some(cat => filters.category?.includes(cat))
      );
    }
    if (filters.shapes?.length) {
      diamonds = diamonds.filter((d) => filters.shapes?.includes(d.shape));
    }
    // ... other existing filters can be merged here if needed, 
    // but diamondService already has them. We are extending it.
    
    // For now, let's keep it simple and focus on the new fields
    return diamonds;
  },

  async getDiamondById(id: string): Promise<Diamond | null> {
    const diamonds = readJsonFile<Diamond[]>(DIAMONDS_FILE, []);
    return diamonds.find((d) => d.id === id) || null;
  },

  // --- Diamond Types ---
  async getDiamondTypes(): Promise<DiamondType[]> {
    const supabase = await createClient();
    const { data: types, error: typesError } = await supabase
      .from('diamond_types')
      .select('*')
      .order('name', { ascending: true });

    if (typesError || !types) return [];

    // Fetch counts from 'diamonds' table
    const { data: diamondCounts, error: countsError } = await supabase
      .from('diamonds')
      .select('type');

    if (countsError || !diamondCounts) return types as DiamondType[];

    return types.map(t => ({
      ...t,
      diamond_count: diamondCounts.filter(d => 
        (d.type || "").toLowerCase() === (t.slug || "").toLowerCase() || 
        (d.type || "").toLowerCase() === (t.id || "").toLowerCase()
      ).length
    })) as DiamondType[];
  },

  async getDiamondTypeBySlug(slug: string): Promise<DiamondType | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('diamond_types')
      .select('*')
      .eq('slug', slug.toLowerCase().trim())
      .single();

    if (error || !data) return null;
    return data as DiamondType;
  },

  async getDiamondTypeById(id: string | undefined): Promise<DiamondType | null> {
    if (!id) return null;
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('diamond_types')
      .select('*')
      .or(`id.eq.${id},slug.eq.${id}`)
      .single();

    if (error || !data) return null;
    return data as DiamondType;
  },

  async upsertDiamondType(data: Partial<DiamondType>): Promise<DiamondType> {
    const { createAdminClient } = await import("@/lib/supabase/admin");
    const supabase = createAdminClient();
    
    const now = new Date().toISOString();
    const upsertData: any = {
      ...data,
      updated_at: now
    };

    if (!data.id) {
      upsertData.created_at = now;
      upsertData.id = crypto.randomUUID();
    }

    const { data: result, error } = await supabase
      .from('diamond_types')
      .upsert(upsertData, { onConflict: 'id' })
      .select()
      .single();

    if (error || !result) {
      throw new Error(`Failed to upsert diamond type: ${error?.message}`);
    }

    // Ensure canonical URL is registered
    if (result.slug) {
      await urlRegistryService.register({
        slug: `/diamonds/type/${result.slug}`,
        type: "category",
        entityId: result.id,
        status: "active"
      });
    }

    return result as DiamondType;
  },

  async deleteDiamondType(id: string): Promise<boolean> {
    const { createAdminClient } = await import("@/lib/supabase/admin");
    const supabase = createAdminClient();
    
    const { error } = await supabase
      .from('diamond_types')
      .delete()
      .eq('id', id);

    if (error) return false;
    
    // Cleanup URL Registry
    await urlRegistryService.deleteByEntityId(id);
    return true;
  },

  // --- Diamond Categories ---
  async getDiamondCategories(): Promise<DiamondCategory[]> {
    const supabase = await createClient();
    const { data: categories, error: catsError } = await supabase
      .from('diamond_categories')
      .select('*')
      .order('name', { ascending: true });

    if (catsError || !categories) return [];

    // Fetch diamonds to count
    const { data: diamonds, error: dError } = await supabase
      .from('diamonds')
      .select('category');

    if (dError || !diamonds) return categories as DiamondCategory[];

    return categories.map(c => ({
      ...c,
      diamond_count: diamonds.filter(d => {
        const dCats = Array.isArray(d.category) ? d.category : [d.category];
        const cSlug = (c.slug || "").toLowerCase();
        const cId = (c.id || "").toLowerCase();
        return dCats.some(cat => {
          const sCat = (cat || "").toLowerCase();
          return sCat === cSlug || sCat === cId;
        });
      }).length
    })) as DiamondCategory[];
  },

  async getDiamondCategoryBySlug(slug: string): Promise<DiamondCategory | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('diamond_categories')
      .select('*')
      .eq('slug', slug.toLowerCase().trim())
      .single();

    if (error || !data) return null;
    return data as DiamondCategory;
  },

  async getDiamondCategoryById(id: string | undefined): Promise<DiamondCategory | null> {
    if (!id) return null;
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('diamond_categories')
      .select('*')
      .or(`id.eq.${id},slug.eq.${id}`)
      .single();

    if (error || !data) return null;
    return data as DiamondCategory;
  },

  async upsertDiamondCategory(data: Partial<DiamondCategory>): Promise<DiamondCategory> {
    const { createAdminClient } = await import("@/lib/supabase/admin");
    const supabase = createAdminClient();
    
    const now = new Date().toISOString();
    const upsertData: any = {
      ...data,
      updated_at: now
    };

    if (!data.id) {
      upsertData.created_at = now;
      upsertData.id = crypto.randomUUID();
    }

    const { data: result, error } = await supabase
      .from('diamond_categories')
      .upsert(upsertData, { onConflict: 'id' })
      .select()
      .single();

    if (error || !result) {
      throw new Error(`Failed to upsert diamond category: ${error?.message}`);
    }

    // Ensure canonical URL is registered
    if (result.slug) {
      await urlRegistryService.register({
        slug: `/diamonds/category/${result.slug}`,
        type: "category",
        entityId: result.id,
        status: "active"
      });
    }

    return result as DiamondCategory;
  },

  async deleteDiamondCategory(id: string): Promise<boolean> {
    const { createAdminClient } = await import("@/lib/supabase/admin");
    const supabase = createAdminClient();
    
    const { error } = await supabase
      .from('diamond_categories')
      .delete()
      .eq('id', id);

    if (error) return false;
    
    // Cleanup URL Registry
    await urlRegistryService.deleteByEntityId(id);
    return true;
  },

  // --- Diamond Shapes ---
  async getDiamondShapes(): Promise<DiamondShape[]> {
    const supabase = await createClient();
    const { data: shapes, error } = await supabase
      .from('shapes')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error || !shapes) return [];

    const diamonds = readJsonFile<Diamond[]>(DIAMONDS_FILE, []);

    return shapes.map(s => ({
      ...s,
      diamond_count: diamonds.filter(d => 
        (d.shape || "").toLowerCase() === (s.slug || "").toLowerCase()
      ).length
    })) as DiamondShape[];
  },

  async getDiamondShapeBySlug(slug: string): Promise<DiamondShape | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('shapes')
      .select('*')
      .eq('slug', slug.toLowerCase())
      .single();

    if (error || !data) return null;
    return data as DiamondShape;
  },

  async upsertWithResilience(supabase: any, table: string, data: any, onConflict: string = 'id') {
    let currentData = { ...data };
    let attempts = 0;
    const maxAttempts = 10;

    while (attempts < maxAttempts) {
      const { data: result, error } = await supabase
        .from(table)
        .upsert(currentData, { onConflict })
        .select()
        .single();

      if (!error) return { data: result, error: null };

      // Check if it's a missing column error (PostgREST PGRST204 or Postgres 42703)
      const isMissingColumn = (error.code === 'PGRST204' || error.code === '42703') && 
                             (error.message.includes('column') || error.message.includes('not exist') || error.message.includes('cache'));

      if (isMissingColumn) {
        // Try to extract column name from error message
        // Example: "Could not find the 'banner_image' column..." or "column 'x' does not exist"
        const match = error.message.match(/[\'\"]([a-z0-9_]+)[\'\"] column/i) || 
                      error.message.match(/column [\'\"]?([a-z0-9_]+)[\'\"]?/i);
        
        if (match && match[1] && match[1].toLowerCase() !== 'of') {
          const colName = match[1];
          console.warn(`[Resilience] Column '${colName}' missing in table '${table}'. Stripping and retrying...`);
          delete currentData[colName];
          attempts++;
          continue;
        }
      }

      return { data: null, error };
    }
    return { data: null, error: new Error("Too many missing columns or unable to resolve schema.") };
  },

  async upsertDiamondShape(data: Partial<DiamondShape>): Promise<DiamondShape> {
    const { createAdminClient } = await import("@/lib/supabase/admin");
    const supabase = createAdminClient();
    
    const upsertData: any = {
      id: data.id || undefined,
      name: data.name,
      slug: data.slug,
      image: data.image,
      scale: data.scale,
      description: data.description,
      is_active: data.is_active ?? true,
      show_on_homepage: data.show_on_homepage ?? false,
      meta_title: data.meta_title,
      meta_description: data.meta_description,
      hero_title: data.hero_title,
      hero_description: data.hero_description,
      banner_image: data.banner_image,
      sort_order: data.sort_order || 0
    };

    const { data: result, error } = await this.upsertWithResilience(
      supabase, 
      'shapes', 
      upsertData, 
      upsertData.id ? 'id' : 'slug'
    );

    if (error || !result) {
      throw new Error(`Failed to upsert shape: ${error?.message || 'Unknown error'}`);
    }

    // Register in URL Registry
    if (result.slug) {
      urlRegistryService.register({
        slug: `/diamonds/shape/${result.slug}`,
        type: "category",
        entityId: result.id,
        status: "active"
      });
    }

    return result as DiamondShape;
  },

  async deleteDiamondShape(identifier: string): Promise<boolean> {
    const { createAdminClient } = await import("@/lib/supabase/admin");
    const supabase = createAdminClient();
    
    // Try to delete by ID first, then by slug if it looks like a slug
    const { error } = await supabase
      .from('shapes')
      .delete()
      .or(`id.eq.${identifier},slug.eq.${identifier}`);
      
    if (error) {
      console.error("Delete shape error:", error);
      return false;
    }
    
    // Cleanup URL Registry
    await urlRegistryService.deleteByEntityId(identifier);
    // Also try by slug in case identifier was a slug
    const entries = await urlRegistryService.getAll();
    const entry = entries.find(e => e.slug.includes(identifier));
    if (entry) await urlRegistryService.delete(entry.slug);

    return true;
  }
};
