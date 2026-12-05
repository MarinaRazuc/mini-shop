
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { removeItem, setQuantity } from './cartSlice';
import { CartItem } from './components/CartItem';
import { CartSummary } from './components/CartSummary';
import { calculateCartTotal, calculateItemCount } from './utils/cartTotals';

export function CartContainer() {
  const dispatch = useAppDispatch();

  const items = useAppSelector(
    (state) => state.cart.items,
  );

  const total = calculateCartTotal(items);
  const itemCount = calculateItemCount(items);

  return (
    <section
      className="cart"
      aria-labelledby="cart-title"
    >
      <h2 id="cart-title">Mi carrito</h2>

      {items.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onQuantityChange={(quantity) =>
                dispatch(
                  setQuantity({
                    productId: item.product.id,
                    quantity,
                  }),
                )
              }
              onRemove={() =>
                dispatch(removeItem(item.product.id))
              }
            />
          ))}
        </ul>
      )}

      <CartSummary
        totalInCents={total}
        itemCount={itemCount}
      />
    </section>
  );
}
