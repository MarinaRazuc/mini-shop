
import type { Product } from '../products.types';

export async function fetchProducts(
  signal?: AbortSignal,
): Promise<Product[]> {
  const url = new URL('/api/products', window.location.origin);

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Error al obtener los productos (${response.status})`,
    );
  }

  return (await response.json()) as Product[];
}
