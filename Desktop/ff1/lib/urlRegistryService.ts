import { createClient } from "./supabase/server";
import { createAdminClient } from "./supabase/admin";

export type UrlType = "product" | "category" | "filter" | "education" | "static" | "media";
export type UrlStatus = "active" | "redirected" | "deleted";

export interface UrlRegistryEntry {
  slug: string;           
  type: UrlType;
  entityId?: string;      
  meta?: Record<string, any>; 
  status: UrlStatus;
  redirectTarget?: string | null;
  seoTitle?: string;       
  seoDescription?: string; 
  isModified?: boolean;   
  createdAt: string;
  updatedAt: string;
}

export const urlRegistryService = {
  async getAll(): Promise<UrlRegistryEntry[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('url_registry')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.error("Error fetching all URL registry entries:", error);
      return [];
    }

    return (data || []).map(this.mapFromDb);
  },

  async getBySlug(slug: string): Promise<UrlRegistryEntry | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('url_registry')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !data) return null;
    return this.mapFromDb(data);
  },

  async getByType(type: UrlType): Promise<UrlRegistryEntry[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('url_registry')
      .select('*')
      .eq('type', type);

    if (error) return [];
    return (data || []).map(this.mapFromDb);
  },

  /**
   * Register a URL. If it already exists and is active, skip. Returns the entry.
   */
  async register(data: Omit<UrlRegistryEntry, "createdAt" | "updatedAt">): Promise<UrlRegistryEntry> {
    const supabase = createAdminClient();
    
    try {
      // Check if exists
      const existing = await this.getBySlug(data.slug);
      if (existing) {
        if (existing.status !== "active") {
          const { data: updated, error } = await supabase
            .from('url_registry')
            .update({
              status: "active",
              redirect_target: null,
              updated_at: new Date().toISOString()
            })
            .eq('slug', data.slug)
            .select()
            .single();
          
          if (!error && updated) return this.mapFromDb(updated);
        }
        return existing;
      }

      const newEntryPayload = this.mapToDb({
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

      const { data: created, error } = await supabase
        .from('url_registry')
        .insert(newEntryPayload)
        .select()
        .single();

      if (error || !created) {
        console.error("Error registering URL:", error);
        throw new Error(`Failed to register URL: ${error?.message}`);
      }

      return this.mapFromDb(created);
    } catch (err) {
      console.error("Registry table access failed:", err);
      // Return a mock entry if registry fails so diamond creation can proceed
      return {
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    }
  },

  async markAsRedirected(slug: string, target: string): Promise<boolean> {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from('url_registry')
      .update({
        status: "redirected",
        redirect_target: target,
        updated_at: new Date().toISOString()
      })
      .eq('slug', slug);

    return !error;
  },

  async update(slug: string, patch: Partial<UrlRegistryEntry>): Promise<boolean> {
    const supabase = createAdminClient();
    
    const dbPatch = this.mapToDb({
      ...patch,
      isModified: true,
      updatedAt: new Date().toISOString()
    });

    const { error } = await supabase
      .from('url_registry')
      .update(dbPatch)
      .eq('slug', slug);

    if (error) {
      console.error("Error updating URL registry:", error);
      return false;
    }
    return true;
  },

  async delete(slug: string): Promise<boolean> {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from('url_registry')
      .delete()
      .eq('slug', slug);

    return !error;
  },

  async deleteByEntityId(entityId: string): Promise<boolean> {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from('url_registry')
      .delete()
      .eq('entity_id', entityId);

    return !error;
  },

  // Helpers to bridge DB snake_case and JSON camelCase
  mapFromDb(row: any): UrlRegistryEntry {
    return {
      slug: row.slug,
      type: row.type,
      entityId: row.entity_id,
      meta: row.meta,
      status: row.status,
      redirectTarget: row.redirect_target,
      seoTitle: row.seo_title,
      seoDescription: row.seo_description,
      isModified: row.is_modified,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  },

  mapToDb(entry: Partial<UrlRegistryEntry>): any {
    const db: any = {};
    if (entry.slug !== undefined) db.slug = entry.slug;
    if (entry.type !== undefined) db.type = entry.type;
    if (entry.entityId !== undefined) db.entity_id = entry.entityId;
    if (entry.meta !== undefined) db.meta = entry.meta;
    if (entry.status !== undefined) db.status = entry.status;
    if (entry.redirectTarget !== undefined) db.redirect_target = entry.redirectTarget;
    if (entry.seoTitle !== undefined) db.seo_title = entry.seoTitle;
    if (entry.seoDescription !== undefined) db.seo_description = entry.seoDescription;
    if (entry.isModified !== undefined) db.is_modified = entry.isModified;
    if (entry.createdAt !== undefined) db.created_at = entry.createdAt;
    if (entry.updatedAt !== undefined) db.updated_at = entry.updatedAt;
    return db;
  }
};
