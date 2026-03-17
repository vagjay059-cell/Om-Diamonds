import { NextRequest, NextResponse } from "next/server";
import { diamondService } from "@/lib/diamondService";
import { createAdminClient } from "@/lib/supabase/admin";
import { Diamond } from "@/types/diamond";

export async function POST(req: NextRequest) {
  try {
    const diamonds: Partial<Diamond>[] = await req.json();
    const supabase = createAdminClient();
    
    if (!Array.isArray(diamonds)) {
      return NextResponse.json({ error: "Invalid data format. Expected an array." }, { status: 400 });
    }

    const results = {
      created: 0,
      updated: 0,
      errors: [] as { sku: string; error: string }[],
    };

    for (const data of diamonds) {
      try {
        if (!data.sku) {
          results.errors.push({ sku: "N/A", error: "Missing SKU" });
          continue;
        }

        // Check if diamond exists by SKU
        const { data: existing } = await supabase
          .from("diamonds")
          .select("id")
          .eq("sku", data.sku)
          .single();

        if (existing) {
          // Update
          await diamondService.updateDiamond(existing.id, data);
          results.updated++;
        } else {
          // Create
          await diamondService.createDiamond(data);
          results.created++;
        }
      } catch (err: any) {
        results.errors.push({ sku: data.sku || "N/A", error: err.message || "Unknown error" });
      }
    }

    return NextResponse.json({
      message: "Bulk import completed",
      ...results
    });
  } catch (error: any) {
    console.error("[POST /api/admin/diamonds/bulk] error:", error);
    return NextResponse.json({ error: error.message || "Bulk import failed" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { ids } = await req.json();
    
    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json({ error: "Invalid IDs. Expected a non-empty array." }, { status: 400 });
    }

    const results = {
      deleted: 0,
      errors: [] as { id: string; error: string }[],
    };

    for (const id of ids) {
      try {
        const success = await diamondService.deleteDiamond(id);
        if (success) {
          results.deleted++;
        } else {
          results.errors.push({ id, error: "Failed to delete" });
        }
      } catch (err: any) {
        results.errors.push({ id, error: err.message || "Unknown error" });
      }
    }

    return NextResponse.json({
      message: "Bulk deletion completed",
      ...results
    });
  } catch (error: any) {
    console.error("[DELETE /api/admin/diamonds/bulk] error:", error);
    return NextResponse.json({ error: error.message || "Bulk deletion failed" }, { status: 500 });
  }
}
