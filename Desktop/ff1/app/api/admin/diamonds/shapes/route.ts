export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { cmsDiamondService } from "@/lib/cms/diamonds";

export async function GET() {
  const shapes = await cmsDiamondService.getDiamondShapes();
  return NextResponse.json(shapes);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const shape = await cmsDiamondService.upsertDiamondShape(body);
    return NextResponse.json(shape);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create shape" }, { status: 500 });
  }
}
