export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { cmsDiamondService } from "@/lib/cms/diamonds";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const type = await cmsDiamondService.getDiamondTypeById(id);
  if (!type) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(type);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const type = await cmsDiamondService.upsertDiamondType({ ...body, id });
    return NextResponse.json(type);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update diamond type" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const success = await cmsDiamondService.deleteDiamondType(id);
  return NextResponse.json({ success });
}
