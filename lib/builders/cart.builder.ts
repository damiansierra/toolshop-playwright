import type { CartItemRequest } from '../models/cart.model';

export function buildCartItem(
  productId: string,
  overrides: Partial<Pick<CartItemRequest, 'quantity'>> = {},
): CartItemRequest {
  return {
    product_id: productId,
    quantity: 1,
    ...overrides,
  };
}
