export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'navigation')
    .single();

  if (error || !data) return NextResponse.json({ links: [], logo: "/images/Logo/LOGO.png", announcementMessages: [] });
  return NextResponse.json(data.value);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const supabase = createAdminClient();
  
  const { error } = await supabase
    .from('site_settings')
    .upsert({
      key: 'navigation',
      value: body,
      updated_at: new Date().toISOString()
    });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(body);
}

