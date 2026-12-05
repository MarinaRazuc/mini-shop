
import { useAppSelector } from './app/hooks';
import { ProductsContainer } from './features/products/ProductsContainer';
import { CartContainer } from './features/cart/CartContainer';
import { calculateItemCount } from './features/cart/utils/cartTotals';

export default function App() {
  const favoriteCount = useAppSelector(
    (state) => state.favorites.productIds.length,
  );

  const cartCount = useAppSelector(
    (state) => calculateItemCount(state.cart.items),
  );

  return (
    <>
      <header className="site-header">
        <div className="header-content">
          <h1>Mini Shop</h1>

          <div className="header-stats" aria-live="polite">
            <span>Favoritos: {favoriteCount}</span>
            <span>Carrito: {cartCount}</span>
          </div>
        </div>
      </header>

      <main className="shop-layout">
        <ProductsContainer />

        <CartContainer />
      </main>
    </>
  );
}
