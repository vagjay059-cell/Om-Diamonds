export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true });
  
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('faqs')
    .insert([{ 
      question: body.question, 
      answer: body.answer, 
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
  
  // For simplicity in a bulk update, we upsert each
  const { error } = await supabase
    .from('faqs')
    .upsert(items.map((item: any) => ({
      id: item.id || undefined,
      question: item.question,
      answer: item.answer,
      sort_order: item.sort_order || 0,
      updated_at: new Date().toISOString()
    })));

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(items);
}

