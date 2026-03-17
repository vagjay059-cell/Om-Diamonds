import { NextResponse } from "next/server";
import { cmsCurrencyService } from "@/lib/cms/currencies";

export async function GET() {
  const data = await cmsCurrencyService.getAllCurrencies();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = await cmsCurrencyService.upsertCurrency(body);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const data = await cmsCurrencyService.upsertCurrency(body);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
