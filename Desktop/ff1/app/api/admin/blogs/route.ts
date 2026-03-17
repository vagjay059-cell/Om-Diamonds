export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { blogService } from "@/lib/blogService";

export async function GET() {
  try {
    const blogs = await blogService.getAllBlogs();
    return NextResponse.json(blogs);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newBlog = await blogService.createBlog(body);
    return NextResponse.json(newBlog);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
