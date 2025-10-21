import { useState, useEffect } from "react";

// Type untuk Package
export type Package = {
  id: string;
  label: string;
  data: string;
  validity: string;
  price: number;
};

// Type untuk Provider
export type ProviderType = {
  id: number;
  name: string;
  logo?: string;
  packages?: Package[];
};

export default function useFetchData() {
  const [providers, setProviders] = useState<ProviderType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      try {
        const response = await fetch("/db.json");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProviders(data.providers || []);
        setError(null);
      } catch (err: any) {
        console.error("Error fetching providers:", err);
        setError(err.message || "Failed to fetch providers");
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, []);

  return { providers, loading, error };
}
