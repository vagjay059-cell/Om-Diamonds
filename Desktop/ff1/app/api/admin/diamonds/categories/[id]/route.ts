export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { cmsDiamondService } from "@/lib/cms/diamonds";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await cmsDiamondService.getDiamondCategoryById(id);
  if (!category) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(category);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const category = await cmsDiamondService.upsertDiamondCategory({ ...body, id });
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update diamond category" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const success = await cmsDiamondService.deleteDiamondCategory(id);
  return NextResponse.json({ success });
}
