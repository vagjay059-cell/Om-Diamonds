export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { cmsDiamondService } from "@/lib/cms/diamonds";

export async function GET() {
  const types = await cmsDiamondService.getDiamondTypes();
  return NextResponse.json(types);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const type = await cmsDiamondService.upsertDiamondType(body);
    return NextResponse.json(type);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create diamond type" }, { status: 500 });
  }
}
