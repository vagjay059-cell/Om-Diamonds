export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('hero_slides')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Map to UI format
  const mapped = (data || []).map(h => ({
    id: h.id,
    eyebrow: h.eyebrow,
    headline: h.headline,
    headlineAccent: h.headline_accent,
    subheadline: h.subheadline,
    ctaPrimary: h.cta_primary,
    ctaSecondary: h.cta_secondary,
    imageUrl: h.image_url,
    accentColor: h.accent_color,
    textPosition: h.text_position,
    order: h.sort_order
  }));

  return NextResponse.json(mapped);
}

export async function POST(req: Request) {
  const body = await req.json();
  const supabase = createAdminClient();
  
  const { data, error } = await supabase
    .from('hero_slides')
    .insert([{
      eyebrow: body.eyebrow,
      headline: body.headline,
      headline_accent: body.headlineAccent,
      subheadline: body.subheadline,
      cta_primary: body.ctaPrimary,
      cta_secondary: body.ctaSecondary,
      image_url: body.imageUrl,
      accent_color: body.accentColor,
      text_position: body.textPosition,
      sort_order: body.order || 0
    }])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  const items = await req.json();
  const supabase = createAdminClient();

  const { error } = await supabase
    .from('hero_slides')
    .upsert(items.map((h: any) => ({
      id: h.id || undefined,
      eyebrow: h.eyebrow,
      headline: h.headline,
      headline_accent: h.headlineAccent,
      subheadline: h.subheadline,
      cta_primary: h.ctaPrimary,
      cta_secondary: h.ctaSecondary,
      image_url: h.imageUrl,
      accent_color: h.accentColor,
      text_position: h.textPosition,
      sort_order: h.order || 0
    })));

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(items);
}

