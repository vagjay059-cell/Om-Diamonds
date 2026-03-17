import { NextRequest, NextResponse } from "next/server";
import { storageService } from "@/lib/storageService";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const shapeSlug = formData.get("shapeSlug") as string;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (!shapeSlug) {
      return NextResponse.json({ error: "Shape slug is required" }, { status: 400 });
    }

    // Basic validation
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Only JPG, PNG, WEBP and SVG allowed." }, { status: 400 });
    }

    const maxSize = 2 * 1024 * 1024; // 2MB for icons
    if (file.size > maxSize) {
      return NextResponse.json({ error: "File too large. Max size is 2MB." }, { status: 400 });
    }

    const url = await storageService.uploadShapeIcon(file);
    
    return NextResponse.json({ success: true, url });
  } catch (error) {
    console.error("Upload failed:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
