
import type { Product } from '../products/products.types';

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartLine[];
}
