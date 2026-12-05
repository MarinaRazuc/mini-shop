export interface Product {
  id: string;
  name: string;
  priceInCents: number;
  category: string;
  imageUrl?: string;
}

export interface ProductFilter {
  search: string;
  category: string;
  onlyFavorites: boolean;
}