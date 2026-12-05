
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../products/products.types';
import type { CartState } from './cart.types';

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const product = action.payload;

      const existing = state.items.find(
        (item) => item.product.id === product.id,
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          product,
          quantity: 1,
        });
      }
    },

    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload,
      );
    },

    setQuantity(
      state,
      action: PayloadAction<{
        productId: string;
        quantity: number;
      }>,
    ) {
      const { productId, quantity } = action.payload;

      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        return;
      }

      const item = state.items.find(
        (entry) => entry.product.id === productId,
      );

      if (item) {
        item.quantity = quantity;
      }
    },
  },
});

export const {
  addItem,
  removeItem,
  setQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
