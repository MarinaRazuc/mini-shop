
import type {
  Product,
  ProductFilter,
} from '../products.types';

export function filterProducts(
  products: readonly Product[],
  filters: ProductFilter,
): Product[] {
  const search = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search);

    const matchesCategory =
      filters.category === '' ||
      product.category === filters.category;

    return matchesSearch && matchesCategory;
  });
}

export function getProductCategories(
  products: readonly Product[],
): string[] {
  return [...new Set(products.map((product) => product.category))]
    .sort((a, b) => a.localeCompare(b, 'es'));
}
