
import type { CartLine } from '../cart.types';
import { formatCurrency } from '../../../shared/utils/formatCurrency';

interface CartItemProps {
  item: CartLine;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItem({
  item,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item;

  return (
    <li className="cart-item">
      <div>
        <h3>{product.name}</h3>

        <p>
          {formatCurrency(product.priceInCents * quantity)}
        </p>
      </div>

      <div className="quantity-controls">
        <button
          type="button"
          aria-label={`Reducir cantidad de ${product.name}`}
          disabled={quantity <= 1}
          onClick={() => onQuantityChange(quantity - 1)}
        >
          −
        </button>

        <span aria-live="polite">
          {quantity}
        </span>

        <button
          type="button"
          aria-label={`Aumentar cantidad de ${product.name}`}
          onClick={() => onQuantityChange(quantity + 1)}
        >
          +
        </button>

        <button
          type="button"
          className="remove-button"
          aria-label={`Eliminar ${product.name} del carrito`}
          onClick={onRemove}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}
