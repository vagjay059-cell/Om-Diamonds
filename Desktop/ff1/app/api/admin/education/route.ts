export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'featured_education')
    .single();

  if (error || !data) return NextResponse.json([]);
  return NextResponse.json(data.value);
}

export async function POST(req: Request) {
  const body = await req.json();
  const supabase = createAdminClient();
  
  const { data: current } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'featured_education')
    .single();
    
  const payload = Array.isArray(current?.value) ? [...current.value, body] : [body];

  const { error } = await supabase
    .from('site_settings')
    .upsert({
      key: 'featured_education',
      value: payload,
      updated_at: new Date().toISOString()
    });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(body);
}

export async function PUT(req: Request) {
  const items = await req.json();
  const supabase = createAdminClient();
  
  const { error } = await supabase
    .from('site_settings')
    .upsert({
      key: 'featured_education',
      value: items,
      updated_at: new Date().toISOString()
    });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(items);
}

