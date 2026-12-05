import type {
  Product,
  ProductFilter,
} from '../products.types';

export function filterProducts(
  products: readonly Product[],
  filters: ProductFilter,
  favoriteIds: readonly string[],
): Product[] {
  const search = filters.search.trim().toLowerCase();
  const favoriteIdSet = new Set(favoriteIds);

  return products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search);

    const matchesCategory =
      filters.category === '' ||
      product.category === filters.category;

    const matchesFavorites =
      !filters.onlyFavorites ||
      favoriteIdSet.has(product.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFavorites
    );
  });
}

export function getProductCategories(
  products: readonly Product[],
): string[] {
  return [
    ...new Set(products.map((product) => product.category)),
  ].sort((a, b) => a.localeCompare(b, 'es'));
}