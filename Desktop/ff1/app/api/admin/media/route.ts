import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { storageService } from "@/lib/storageService";

export async function GET() {
  try {
    const uploadsDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadsDir)) {
      return NextResponse.json([]);
    }

    const files: any[] = [];

    function walkDir(dir: string, relativePath: string = "") {
      const items = fs.readdirSync(dir, { withFileTypes: true });
      for (const item of items) {
        const fullPath = path.join(dir, item.name);
        const relPath = path.join(relativePath, item.name);
        
        if (item.isDirectory()) {
          walkDir(fullPath, relPath);
        } else {
          const stats = fs.statSync(fullPath);
          files.push({
            name: item.name,
            url: `/uploads/${relPath.replace(/\\/g, "/")}`,
            size: stats.size,
            type: getFileType(item.name),
            updatedAt: stats.mtime.toISOString(),
            directory: relativePath.replace(/\\/g, "/") || "root"
          });
        }
      }
    }

    walkDir(uploadsDir);

    // Sort by newest first
    files.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return NextResponse.json(files);
  } catch (error) {
    console.error("Media fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch media" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { url } = await req.json();
    if (!url) return NextResponse.json({ error: "URL is required" }, { status: 400 });

    const success = await storageService.deleteFile(url);
    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ error: "File not found or could not be deleted" }, { status: 404 });
    }
  } catch (error) {
    console.error("Media delete error:", error);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

function getFileType(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase();
  if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext || "")) return "image";
  if (["mp4", "webm", "mov"].includes(ext || "")) return "video";
  if (ext === "pdf") return "pdf";
  return "other";
}
