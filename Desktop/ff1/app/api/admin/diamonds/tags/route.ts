export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { cmsTagsService } from "@/lib/cms/tags";

export async function GET() {
  const tags = await cmsTagsService.getDiamondTags();
  return NextResponse.json(tags);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const tag = await cmsTagsService.upsertTag(body);
    return NextResponse.json(tag);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create tag" }, { status: 500 });
  }
}
