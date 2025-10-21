export type Package = {
  id: string;
  label: string;
  data: string;
  validity: string;
  price: number;
};

export type ProviderType = {
  id: number;
  name: string;
  logo?: string;
  packages?: Package[];
};

export type CartItem = Package & { provider: string; qty?: number };
