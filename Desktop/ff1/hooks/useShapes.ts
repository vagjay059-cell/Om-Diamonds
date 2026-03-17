import { useState, useEffect } from "react";

interface Shape {
  name: string;
  slug: string;
  image: string;
  scale: number;
}

export function useShapes() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/shapes")
      .then(res => res.json())
      .then(setShapes)
      .finally(() => setLoading(false));
  }, []);

  return { shapes, loading };
}
