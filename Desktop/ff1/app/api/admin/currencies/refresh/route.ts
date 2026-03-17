import { NextResponse } from "next/server";
import { cmsCurrencyService } from "@/lib/cms/currencies";

export async function POST() {
  try {
    const success = await cmsCurrencyService.refreshCurrencyRates();
    return NextResponse.json({ success });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
