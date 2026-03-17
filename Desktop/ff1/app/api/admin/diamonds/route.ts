export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from "next/server";
import { diamondService } from "@/lib/diamondService";
import { DiamondFilters } from "@/types/diamond";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  
  const filters: DiamondFilters = {
    type: url.searchParams.get("type")?.split(","),
    category: url.searchParams.get("category")?.split(","),
    tags: url.searchParams.get("tags")?.split(","),
    shapes: url.searchParams.get("shapes")?.split(",") as any,
    cut: url.searchParams.get("cut")?.split(","),
    color: url.searchParams.get("color")?.split(","),
    clarity: url.searchParams.get("clarity")?.split(","),
    lab: url.searchParams.get("lab")?.split(","),
    price_min: url.searchParams.get("price_min") ? Number(url.searchParams.get("price_min")) : undefined,
    price_max: url.searchParams.get("price_max") ? Number(url.searchParams.get("price_max")) : undefined,
    carat_min: url.searchParams.get("carat_min") ? Number(url.searchParams.get("carat_min")) : undefined,
    carat_max: url.searchParams.get("carat_max") ? Number(url.searchParams.get("carat_max")) : undefined,
    sort: url.searchParams.get("sort") as any,
  };

  const results = await diamondService.getDiamonds(filters);
  const ranges  = await diamondService.getFilterRanges(filters);

  const response = {
    diamonds: results,
    total: results.length,
    ranges
  };

  // Search by SKU or ID (additional bridge for admin table)
  const search = url.searchParams.get("search")?.toLowerCase();
  if (search) {
    const filtered = results.filter(d => 
      d.sku.toLowerCase().includes(search) || 
      d.id.toLowerCase().includes(search)
    );
    return NextResponse.json(filtered);
  }

  return NextResponse.json(response);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newDiamond = await diamondService.createDiamond(body);
    return NextResponse.json(newDiamond);
  } catch (error: any) {
    console.error("[POST /api/admin/diamonds] error:", error);
    return NextResponse.json({ error: error.message || "Failed to create diamond" }, { status: 500 });
  }
}
