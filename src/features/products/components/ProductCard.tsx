
import type { Product } from '../products.types';
import { FavoriteButton } from '../../favorites/FavoriteButton';
import { formatCurrency } from '../../../shared/utils/formatCurrency';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAddToCart: () => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="product-card">
      {product.imageUrl ? (
        <img
          className="product-image"
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
        />
      ) : (
        <div
          className="product-placeholder"
          aria-hidden="true"
        >
          {product.name.charAt(0)}
        </div>
      )}

      <div className="product-heading">
        <h3>{product.name}</h3>

        <FavoriteButton
          productName={product.name}
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      </div>

      <p className="product-category">
        {product.category}
      </p>

      <p className="product-price">
        {formatCurrency(product.priceInCents)}
      </p>

      <button
        type="button"
        className="primary-button"
        aria-label={`Agregar ${product.name} al carrito`}
        onClick={onAddToCart}
      >
        Agregar al carrito
      </button>
    </article>
  );
}
