import { NextRequest, NextResponse } from "next/server";
import { urlRegistryService } from "@/lib/urlRegistryService";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") as "product" | "category" | "static" | null;

  const all = type
    ? await urlRegistryService.getByType(type)
    : await urlRegistryService.getAll();

  return NextResponse.json(all);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { slug, newSlug, status, redirectTarget, seoTitle, seoDescription } = body;

    if (!slug) {
      return NextResponse.json({ error: "slug is required" }, { status: 400 });
    }

    // Handle slug renaming
    if (newSlug && newSlug !== slug) {
      const existing = await urlRegistryService.getBySlug(newSlug);
      if (existing) {
        return NextResponse.json({ error: "New slug already exists" }, { status: 400 });
      }

      const oldEntry = await urlRegistryService.getBySlug(slug);
      if (!oldEntry) {
        return NextResponse.json({ error: "Original slug not found" }, { status: 404 });
      }

      // 1. Keep old entry as active
      // (No status change needed for oldEntry)

      // 2. Register new slug as a REDIRECT to the old (canonical) slug
      await urlRegistryService.register({
        slug: newSlug,
        type: oldEntry.type,
        entityId: oldEntry.entityId,
        meta: oldEntry.meta,
        status: "redirected",
        redirectTarget: slug, // Points back to canonical
        isModified: true,     // Manual rename makes it modified
      });

      return NextResponse.json({ success: true, aliasCreated: true });
    }

    if (status === "redirected" && !redirectTarget) {
      return NextResponse.json(
        { error: "redirectTarget is required when marking as redirected" },
        { status: 400 }
      );
    }

    const success = await urlRegistryService.update(slug, { 
      status, 
      redirectTarget,
      seoTitle,
      seoDescription
    });

    if (!success) {
      return NextResponse.json({ error: "URL not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT URL error:", error);
    return NextResponse.json({ error: "Invalid request or database error" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "slug is required" }, { status: 400 });
    }

    const entry = await urlRegistryService.getBySlug(slug);
    if (!entry) {
      return NextResponse.json({ error: "URL not found" }, { status: 404 });
    }

    if (!entry.isModified) {
      return NextResponse.json({ error: "Only modified URLs can be deleted" }, { status: 403 });
    }

    const success = await urlRegistryService.delete(slug);
    if (!success) {
      return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE URL error:", error);
    return NextResponse.json({ error: "Invalid request or database error" }, { status: 400 });
  }
}
