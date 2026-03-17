import { NextResponse } from "next/server";
import { cmsTagsService } from "@/lib/cms/tags";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tag = await cmsTagsService.getTagById(id);
  if (!tag) return NextResponse.json({ error: "Tag not found" }, { status: 404 });
  return NextResponse.json(tag);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await cmsTagsService.upsertTag({ ...body, id });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update tag" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const success = await cmsTagsService.deleteTag(id);
  if (!success) return NextResponse.json({ error: "Failed to delete" }, { status: 404 });
  return NextResponse.json({ success: true });
}
