import { NextRequest, NextResponse } from "next/server";
import { storageService } from "@/lib/storageService";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const diamondId = formData.get("diamondId") as string;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (!diamondId) {
      return NextResponse.json({ error: "Diamond ID is required" }, { status: 400 });
    }

    // Basic validation
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Only JPG, PNG, and WEBP allowed." }, { status: 400 });
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: "File too large. Max size is 10MB." }, { status: 400 });
    }

    const url = await storageService.uploadDiamondImage(file, diamondId);
    
    // Register the image URL in the registry
    const { urlRegistryService } = await import("@/lib/urlRegistryService");
    await urlRegistryService.register({
      slug: url,
      type: "media",
      entityId: diamondId,
      status: "active",
      meta: { filename: file.name }
    });

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Upload failed:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
