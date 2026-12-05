
import type { Product } from '../products.types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductList({
  products,
  favoriteIds,
  onToggleFavorite,
  onAddToCart,
}: ProductListProps) {
  if (products.length === 0) {
    return <p>No se encontraron productos.</p>;
  }

  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            isFavorite={favoriteIds.includes(product.id)}
            onToggleFavorite={() =>
              onToggleFavorite(product.id)
            }
            onAddToCart={() => onAddToCart(product)}
          />
        </li>
      ))}
    </ul>
  );
}
