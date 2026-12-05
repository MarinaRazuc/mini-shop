
import { describe, expect, it } from 'vitest';
import reducer, { toggleFavorite } from './favoritesSlice';

describe('favoritesSlice', () => {
  it('starts with no favorites', () => {
    const state = reducer(undefined, { type: 'init' });

    expect(state.productIds).toEqual([]);
  });

  it('adds a product to favorites', () => {
    const state = reducer(undefined, toggleFavorite('1'));

    expect(state.productIds).toEqual(['1']);
  });

  it('removes an existing favorite', () => {
    const initial = reducer(undefined, toggleFavorite('1'));

    const state = reducer(initial, toggleFavorite('1'));

    expect(state.productIds).toEqual([]);
  });

  it('keeps other favorites when removing one', () => {
    const first = reducer(undefined, toggleFavorite('1'));

    const second = reducer(first, toggleFavorite('2'));

    const state = reducer(second, toggleFavorite('1'));

    expect(state.productIds).toEqual(['2']);
  });
});
