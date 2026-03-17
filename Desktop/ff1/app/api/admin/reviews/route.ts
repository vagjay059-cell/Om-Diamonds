import { NextResponse } from "next/server";
import { cmsReviewService } from "@/lib/cms/reviews";

export async function GET() {
  const data = await cmsReviewService.getAllReviews();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  try {
    const items = await req.json();
    await cmsReviewService.syncReviews(items);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
