import { useState, useEffect } from "react";

interface SocialSettings {
  instagramImages: { id: number; src: string; alt: string }[];
}

export function useSocial() {
  const [social, setSocial] = useState<SocialSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/social")
      .then(res => res.json())
      .then(setSocial)
      .finally(() => setLoading(false));
  }, []);

  return { social, loading };
}
