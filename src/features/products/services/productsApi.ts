import type { Product } from '../products.types';

const API_KEY = 'demo-fake-api-key-not-a-real-secret';

export async function fetchProducts(
  signal?: AbortSignal,
  category?: string,
): Promise<Product[]> {
  const url = new URL('/api/products', window.location.origin);

  if (category) {
    url.searchParams.set('category', category);
  }

  const response = await fetch(url, {
    signal,
    headers: {
      'X-API-Key': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Error al obtener los productos (${response.status})`,
    );
  }

  return (await response.json()) as Product[];
}