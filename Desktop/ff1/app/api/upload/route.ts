import { NextRequest, NextResponse } from "next/server";
import { storageService } from "@/lib/storageService";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const directory = formData.get("directory") as string || "general";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Only allow image types
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Only image files allowed" }, { status: 400 });
    }

    // Upload to Supabase instead of local filesystem
    const url = await storageService.uploadFile(file, `uploads/${directory}`);

    // Register the URL in the registry for tracking/SEO
    try {
      const { urlRegistryService } = await import("@/lib/urlRegistryService");
      await urlRegistryService.register({
        slug: url,
        type: "media",
        entityId: "cms-upload",
        status: "active",
        meta: { filename: file.name, directory }
      });
    } catch (registryError) {
      console.warn("URL Registry registration failed (non-critical):", registryError);
    }

    return NextResponse.json({ url });
  } catch (err) {
    console.error("[upload] error:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}


