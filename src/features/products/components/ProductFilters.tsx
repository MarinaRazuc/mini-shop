import type { ProductFilter } from '../products.types';

interface ProductFiltersProps {
  filters: ProductFilter;
  categories: string[];
  onChange: (filters: ProductFilter) => void;
}

export function ProductFilters({
  filters,
  categories,
  onChange,
}: ProductFiltersProps) {
  return (
    <div className="product-filters">
      <div className="form-field">
        <label htmlFor="product-search">
          Buscar productos
        </label>

        <input
          id="product-search"
          type="search"
          placeholder="Nombre del producto"
          value={filters.search}
          onChange={(event) =>
            onChange({
              ...filters,
              search: event.target.value,
            })
          }
        />
      </div>

      <div className="form-field">
        <label htmlFor="product-category">
          Categoría
        </label>

        <select
          id="product-category"
          value={filters.category}
          onChange={(event) =>
            onChange({
              ...filters,
              category: event.target.value,
            })
          }
        >
          <option value="">Todas las categorías</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <label className="favorite-filter">
        <input
          type="checkbox"
          checked={filters.onlyFavorites}
          onChange={(event) =>
            onChange({
              ...filters,
              onlyFavorites: event.target.checked,
            })
          }
        />
        Solo favoritos
      </label>
    </div>
  );
}