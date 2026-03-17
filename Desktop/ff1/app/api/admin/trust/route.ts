export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('trust_pillars')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const supabase = createAdminClient();
  
  const { data, error } = await supabase
    .from('trust_pillars')
    .insert([{
      icon: body.icon,
      title: body.title,
      description: body.description,
      sort_order: body.sort_order || 0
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
    .from('trust_pillars')
    .upsert(items.map((t: any) => ({
      id: t.id || undefined,
      icon: t.icon,
      title: t.title,
      description: t.description,
      sort_order: t.sort_order || 0
    })));

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(items);
}

