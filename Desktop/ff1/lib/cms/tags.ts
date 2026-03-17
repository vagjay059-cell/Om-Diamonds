import { createClient } from "../supabase/server";
import { createAdminClient } from "../supabase/admin";
import { DiamondTag } from "@/types/diamond";
import { urlRegistryService } from "../urlRegistryService";

export const cmsTagsService = {
  /**
   * Fetch all tags with dynamic diamond counts.
   */
  async getDiamondTags(): Promise<DiamondTag[]> {
    const supabase = await createClient();
    const { data: tags, error: tagsError } = await supabase
      .from('diamond_tags')
      .select('*')
      .order('name', { ascending: true });

    if (tagsError || !tags) return [];

    // Fetch diamonds to count tag usage
    const { data: diamonds, error: dError } = await supabase
      .from('diamonds')
      .select('tags');

    if (dError || !diamonds) return tags as DiamondTag[];

    return tags.map(tag => ({
      ...tag,
      diamond_count: diamonds.filter(d => 
        Array.isArray(d.tags) && (d.tags.includes(tag.slug) || d.tags.includes(tag.id))
      ).length
    })) as DiamondTag[];
  },

  async getTagBySlug(slug: string): Promise<DiamondTag | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('diamond_tags')
      .select('*')
      .eq('slug', slug.toLowerCase().trim())
      .single();

    if (error || !data) return null;
    return data as DiamondTag;
  },

  async getTagById(id: string): Promise<DiamondTag | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('diamond_tags')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) return null;
    return data as DiamondTag;
  },

  /**
   * Create or update a tag. Normalizes slug.
   */
  async upsertTag(data: Partial<DiamondTag>): Promise<DiamondTag> {
    const supabase = createAdminClient();
    
    // Normalize name and slug
    const name = data.name?.trim() || "";
    const slug = (data.slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')).trim();

    const now = new Date().toISOString();
    const upsertData: any = {
      ...data,
      name,
      slug,
      updated_at: now
    };

    if (!data.id) {
       upsertData.id = crypto.randomUUID();
       upsertData.created_at = now;
    }

    const { data: result, error } = await supabase
      .from('diamond_tags')
      .upsert(upsertData, { onConflict: 'id' })
      .select()
      .single();

    if (error || !result) {
      throw new Error(`Failed to upsert tag: ${error?.message}`);
    }

    // Ensure canonical URL is registered
    if (result.slug) {
      await urlRegistryService.register({
        slug: `/diamonds/tag/${result.slug}`,
        type: "category",
        entityId: result.id,
        status: "active"
      });
    }

    return result as DiamondTag;
  },

  async deleteTag(id: string): Promise<boolean> {
    const supabase = createAdminClient();
    
    // We need the tag info to clean up diamond references
    const tag = await this.getTagById(id);
    if (!tag) return false;

    // Remove from diamond_tags
    const { error: delError } = await supabase
      .from('diamond_tags')
      .delete()
      .eq('id', id);

    if (delError) return false;

    // Clean up diamond references in Supabase
    // This is more complex because 'tags' is a text[] array in Postgres
    // We'll use a raw query-like logic if possible, or fetch and update
    const { data: diamonds, error: fetchError } = await supabase
      .from('diamonds')
      .select('id, tags')
      .or(`tags.cs.{${tag.slug}},tags.cs.{${tag.id}}`);

    if (!fetchError && diamonds) {
      for (const d of diamonds) {
        const newTags = d.tags.filter((t: string) => t !== tag.slug && t !== tag.id);
        await supabase
          .from('diamonds')
          .update({ tags: newTags })
          .eq('id', d.id);
      }
    }
    
    // Cleanup URL Registry
    await urlRegistryService.deleteByEntityId(id);

    return true;
  }
};
