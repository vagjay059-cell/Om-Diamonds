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

    // Basic validation for PDF
    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Invalid file type. Only PDF allowed for certificates." }, { status: 400 });
    }

    const maxSize = 20 * 1024 * 1024; // 20MB for PDFs
    if (file.size > maxSize) {
      return NextResponse.json({ error: "File too large. Max size is 20MB." }, { status: 400 });
    }

    // Upload to certificates directory
    const url = await storageService.uploadFile(file, `uploads/certificates/${diamondId}`);
    
    // Register the URL in the registry
    const { urlRegistryService } = await import("@/lib/urlRegistryService");
    await urlRegistryService.register({
      slug: url,
      type: "media",
      entityId: diamondId,
      status: "active",
      meta: { filename: file.name, contentType: "application/pdf" }
    });

    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Certificate upload failed:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
