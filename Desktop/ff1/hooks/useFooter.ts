import { useState, useEffect } from "react";

interface FooterSettings {
  links: Record<string, { label: string; href: string }[]>;
}

export function useFooter() {
  const [footer, setFooter] = useState<FooterSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/footer")
      .then(res => res.json())
      .then(setFooter)
      .finally(() => setLoading(false));
  }, []);

  return { footer, loading };
}
