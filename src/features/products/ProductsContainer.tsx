import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { addItem } from '../cart/cartSlice';
import { toggleFavorite } from '../favorites/favoritesSlice';
import { ProductFilters } from './components/ProductFilters';
import { ProductList } from './components/ProductList';
import { useProducts } from './hooks/useProducts';
import {
  filterProducts,
  getProductCategories,
} from './utils/filterProducts';
import type { ProductFilter } from './products.types';

export function ProductsContainer() {
  const dispatch = useAppDispatch();

  const favoriteIds = useAppSelector(
    (state) => state.favorites.productIds,
  );

  const { state, retry } = useProducts();

  const [filters, setFilters] = useState<ProductFilter>({
    search: '',
    category: '',
    onlyFavorites: false,
  });

  return (
    <section aria-labelledby="products-title">
      <h2 id="products-title">Productos</h2>

      {state.status === 'loading' && (
        <p role="status">Cargando productos...</p>
      )}

      {state.status === 'error' && (
        <div className="error-panel">
          <p role="alert">{state.message}</p>

          <button type="button" onClick={retry}>
            Reintentar
          </button>
        </div>
      )}

      {state.status === 'success' && (
        <>
          <ProductFilters
            filters={filters}
            categories={getProductCategories(state.products)}
            onChange={setFilters}
          />

          <ProductList
            products={filterProducts(
              state.products,
              filters,
              favoriteIds,
            )}
            favoriteIds={favoriteIds}
            onToggleFavorite={(productId) =>
              dispatch(toggleFavorite(productId))
            }
            onAddToCart={(product) =>
              dispatch(addItem(product))
            }
          />
        </>
      )}
    </section>
  );
}