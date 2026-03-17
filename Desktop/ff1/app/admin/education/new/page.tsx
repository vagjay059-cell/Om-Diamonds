"use client";

import BlogEditorPage from "../editor";
import { Suspense } from "react";

export default function NewBlog() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogEditorPage id="new" />
    </Suspense>
  );
}
