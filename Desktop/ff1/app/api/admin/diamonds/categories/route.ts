export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { cmsDiamondService } from "@/lib/cms/diamonds";

export async function GET() {
  const categories = await cmsDiamondService.getDiamondCategories();
  return NextResponse.json(categories);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const category = await cmsDiamondService.upsertDiamondCategory(body);
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create diamond category" }, { status: 500 });
  }
}
