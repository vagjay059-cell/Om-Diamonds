import { useState, useEffect } from "react";
import { NavigationLink } from "@/types";
import { navigationService } from "@/services/navigationService";

export function useNavigation() {
  const [links, setLinks] = useState<NavigationLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigationService.getNavigation()
      .then(setLinks)
      .finally(() => setLoading(false));
  }, []);

  return { links, loading };
}
