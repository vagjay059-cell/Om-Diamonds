export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('shapes')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  const items = await req.json() as any[];
  const supabase = createAdminClient();

  try {
    // 1. Get current IDs to identify which ones to delete
    const { data: currentShapes } = await supabase.from('shapes').select('id');
    const incomingIds = items.filter(s => s.id).map(s => s.id);
    
    if (currentShapes) {
      const idsToDelete = currentShapes
        .map(s => s.id)
        .filter(id => !incomingIds.includes(id));
        
      if (idsToDelete.length > 0) {
        await supabase.from('shapes').delete().in('id', idsToDelete);
      }
    }

    // 2. Upsert the items with resilience
    let currentUpsertItems = items.map((s: any) => ({
      id: s.id || undefined,
      name: s.name,
      slug: s.slug,
      image: s.image,
      scale: s.scale,
      description: s.description,
      is_active: s.is_active ?? true,
      meta_title: s.meta_title,
      meta_description: s.meta_description,
      hero_title: s.hero_title,
      hero_description: s.hero_description,
      banner_image: s.banner_image,
      sort_order: s.sort_order || 0,
      show_on_homepage: s.show_on_homepage ?? false,
    }));

    let attempts = 0;
    while (attempts < 10) {
      const { error } = await supabase.from('shapes').upsert(currentUpsertItems);
      
      if (!error) break;

      const isMissingColumn = (error.code === 'PGRST204' || error.code === '42703') && 
                             (error.message.includes('column') || error.message.includes('not exist') || error.message.includes('cache'));

      if (isMissingColumn) {
        const match = error.message.match(/[\'\"]([a-z0-9_]+)[\'\"] column/i) || 
                      error.message.match(/column [\'\"]?([a-z0-9_]+)[\'\"]?/i);
        
        if (match && match[1] && match[1].toLowerCase() !== 'of') {
          const colName = match[1];
          console.warn(`[Resilience] Sync API: Column '${colName}' missing. Stripping and retrying...`);
          currentUpsertItems = currentUpsertItems.map(item => {
            const newItem = { ...item };
            delete (newItem as any)[colName];
            return newItem;
          });
          attempts++;
          continue;
        }
      }
      throw error;
    }

    return NextResponse.json(items);
  } catch (error: any) {
    console.error("Shapes Sync Error:", error);
    return NextResponse.json({ error: error.message || "Failed to sync shapes" }, { status: 500 });
  }
}

