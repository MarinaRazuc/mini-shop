import { describe, expect, it } from 'vitest';
import type {
  Product,
  ProductFilter,
} from '../products.types';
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

const defaultFilters: ProductFilter = {
  search: '',
  category: '',
  onlyFavorites: false,
};

describe('filterProducts', () => {
  it('returns all products when filters are empty', () => {
    expect(
      filterProducts(products, defaultFilters, []),
    ).toEqual(products);
  });

  it('filters products by name', () => {
    const result = filterProducts(
      products,
      { ...defaultFilters, search: 'teclado' },
      [],
    );

    expect(result.map((product) => product.id))
      .toEqual(['1', '2']);
  });

  it('ignores case and surrounding whitespace', () => {
    const result = filterProducts(
      products,
      { ...defaultFilters, search: '  MOCHILA  ' },
      [],
    );

    expect(result.map((product) => product.id))
      .toEqual(['3']);
  });

  it('filters products by category', () => {
    const result = filterProducts(
      products,
      { ...defaultFilters, category: 'Accesorios' },
      [],
    );

    expect(result.map((product) => product.id))
      .toEqual(['3']);
  });

  it('combines text and category filters', () => {
    const result = filterProducts(
      products,
      {
        ...defaultFilters,
        search: 'compacto',
        category: 'Electrónica',
      },
      [],
    );

    expect(result.map((product) => product.id))
      .toEqual(['2']);
  });

  it('returns an empty array when nothing matches', () => {
    expect(
      filterProducts(
        products,
        { ...defaultFilters, search: 'Monitor' },
        [],
      ),
    ).toEqual([]);
  });

  it('returns no results when the category does not match', () => {
    expect(
      filterProducts(
        products,
        {
          ...defaultFilters,
          search: 'Teclado',
          category: 'Accesorios',
        },
        [],
      ),
    ).toEqual([]);
  });

  it('returns only favorite products when enabled', () => {
    const result = filterProducts(
      products,
      { ...defaultFilters, onlyFavorites: true },
      ['1', '3'],
    );

    expect(result.map((product) => product.id))
      .toEqual(['1', '3']);
  });

  it('returns an empty array when no favorites exist', () => {
    expect(
      filterProducts(
        products,
        { ...defaultFilters, onlyFavorites: true },
        [],
      ),
    ).toEqual([]);
  });

  it('ignores favorites when the filter is disabled', () => {
    expect(
      filterProducts(products, defaultFilters, ['1']),
    ).toEqual(products);
  });

  it('combines search, category and favorites filters', () => {
    const result = filterProducts(
      products,
      {
        search: 'teclado',
        category: 'Electrónica',
        onlyFavorites: true,
      },
      ['2', '3'],
    );

    expect(result.map((product) => product.id))
      .toEqual(['2']);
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