
import { describe, expect, it } from 'vitest';
import type { Product } from '../products/products.types';
import reducer, {
  addItem,
  removeItem,
  setQuantity,
} from './cartSlice';

const product: Product = {
  id: '1',
  name: 'Teclado',
  priceInCents: 4999,
  category: 'Electrónica',
};

describe('cartSlice', () => {
  it('starts with an empty cart', () => {
    const state = reducer(undefined, { type: 'init' });

    expect(state.items).toEqual([]);
  });

  it('adds a product with quantity one', () => {
    const state = reducer(undefined, addItem(product));

    expect(state.items).toEqual([
      {
        product,
        quantity: 1,
      },
    ]);
  });

  it('increments quantity when adding the same product', () => {
    const initial = reducer(undefined, addItem(product));

    const state = reducer(initial, addItem(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0]?.quantity).toBe(2);
  });

  it('updates the quantity of an existing product', () => {
    const initial = reducer(undefined, addItem(product));

    const state = reducer(
      initial,
      setQuantity({
        productId: product.id,
        quantity: 4,
      }),
    );

    expect(state.items[0]?.quantity).toBe(4);
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    'rejects invalid quantity %s',
    (quantity) => {
      const initial = reducer(undefined, addItem(product));

      const state = reducer(
        initial,
        setQuantity({
          productId: product.id,
          quantity,
        }),
      );

      expect(state.items[0]?.quantity).toBe(1);
    },
  );

  it('removes a product from the cart', () => {
    const initial = reducer(undefined, addItem(product));

    const state = reducer(initial, removeItem(product.id));

    expect(state.items).toEqual([]);
  });

  it('ignores quantity changes for unknown products', () => {
    const initial = reducer(undefined, addItem(product));

    const state = reducer(
      initial,
      setQuantity({
        productId: 'unknown',
        quantity: 3,
      }),
    );

    expect(state).toEqual(initial);
  });
});
