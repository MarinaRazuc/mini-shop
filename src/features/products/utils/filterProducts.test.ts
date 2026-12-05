
import { describe, expect, it } from 'vitest';
import type { Product } from '../products.types';
import {
  filterProducts,
  getProductCategories,
} from './filterProducts';

const products: Product[] = [
  {
    id: '1',
    name: 'Teclado mecánico',
    priceInCents: 4999,
    category: 'Electrónica',
  },
  {
    id: '2',
    name: 'Teclado compacto',
    priceInCents: 2999,
    category: 'Electrónica',
  },
  {
    id: '3',
    name: 'Mochila urbana',
    priceInCents: 1999,
    category: 'Accesorios',
  },
];

describe('filterProducts', () => {
  it('returns all products when filters are empty', () => {
    expect(
      filterProducts(products, {
        search: '',
        category: '',
      }),
    ).toEqual(products);
  });

  it('filters products by name', () => {
    const result = filterProducts(products, {
      search: 'teclado',
      category: '',
    });

    expect(result.map((product) => product.id))
      .toEqual(['1', '2']);
  });

  it('ignores case and surrounding whitespace', () => {
    const result = filterProducts(products, {
      search: '  MOCHILA  ',
      category: '',
    });

    expect(result.map((product) => product.id))
      .toEqual(['3']);
  });

  it('filters products by category', () => {
    const result = filterProducts(products, {
      search: '',
      category: 'Accesorios',
    });

    expect(result.map((product) => product.id))
      .toEqual(['3']);
  });

  it('combines text and category filters', () => {
    const result = filterProducts(products, {
      search: 'compacto',
      category: 'Electrónica',
    });

    expect(result.map((product) => product.id))
      .toEqual(['2']);
  });

  it('returns an empty array when nothing matches', () => {
    expect(
      filterProducts(products, {
        search: 'Monitor',
        category: '',
      }),
    ).toEqual([]);
  });

  it('returns no results when the category does not match', () => {
    expect(
      filterProducts(products, {
        search: 'Teclado',
        category: 'Accesorios',
      }),
    ).toEqual([]);
  });
});

describe('getProductCategories', () => {
  it('returns unique categories in alphabetical order', () => {
    expect(getProductCategories(products)).toEqual([
      'Accesorios',
      'Electrónica',
    ]);
  });

  it('returns an empty array for an empty catalog', () => {
    expect(getProductCategories([])).toEqual([]);
  });
});
