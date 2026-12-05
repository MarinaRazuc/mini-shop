import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice';
import favoritesReducer from '../features/favorites/favoritesSlice';

export function createAppStore() {
  const savedFavorites = localStorage.getItem('mini-shop-favorites');

  const store = configureStore({
    reducer: {
      cart: cartReducer,
      favorites: favoritesReducer,
    },
    preloadedState: {
      favorites: {
        productIds: savedFavorites
          ? JSON.parse(savedFavorites)
          : [],
      },
    },
  });

  store.subscribe(() => {
    localStorage.setItem(
      'mini-shop-favorites',
      JSON.stringify(store.getState().favorites.productIds),
    );
  });

  return store;
}

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];