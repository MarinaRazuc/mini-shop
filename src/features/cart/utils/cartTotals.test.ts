
import { describe, expect, it } from 'vitest';
import type { CartLine } from '../cart.types';
import {
  calculateCartTotal,
  calculateItemCount,
} from './cartTotals';

const items: CartLine[] = [
  {
    product: {
      id: '1',
      name: 'Teclado',
      priceInCents: 4999,
      category: 'Electrónica',
    },
    quantity: 2,
  },
  {
    product: {
      id: '2',
      name: 'Taza',
      priceInCents: 999,
      category: 'Hogar',
    },
    quantity: 1,
  },
];

describe('calculateCartTotal', () => {
  it('returns zero for an empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it('calculates the total using quantities', () => {
    expect(calculateCartTotal(items)).toBe(10997);
  });

  it('preserves monetary precision using integer cents', () => {
    const smallItems: CartLine[] = [
      {
        product: {
          id: '1',
          name: 'Producto A',
          priceInCents: 10,
          category: 'Hogar',
        },
        quantity: 1,
      },
      {
        product: {
          id: '2',
          name: 'Producto B',
          priceInCents: 20,
          category: 'Hogar',
        },
        quantity: 1,
      },
    ];

    expect(calculateCartTotal(smallItems)).toBe(30);
  });
});

describe('calculateItemCount', () => {
  it('returns zero for an empty cart', () => {
    expect(calculateItemCount([])).toBe(0);
  });

  it('counts total units instead of distinct products', () => {
    expect(calculateItemCount(items)).toBe(3);
  });
});
