
import type { CartLine } from '../cart.types';

export function calculateCartTotal(
  items: readonly CartLine[],
): number {
  return items.reduce(
    (total, item) =>
      total + item.product.priceInCents * item.quantity,
    0,
  );
}

export function calculateItemCount(
  items: readonly CartLine[],
): number {
  return items.reduce(
    (total, item) => total + item.quantity,
    0,
  );
}
