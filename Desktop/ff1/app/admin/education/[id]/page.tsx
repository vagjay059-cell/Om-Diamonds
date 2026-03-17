"use client";

import BlogEditorPage from "../editor";
import { Suspense } from "react";

export default function EditBlog() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogEditorPage />
    </Suspense>
  );
}
