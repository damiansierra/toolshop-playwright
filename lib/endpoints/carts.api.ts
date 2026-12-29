import type { APIRequestContext, APIResponse } from '@playwright/test';

import type { CartItemRequest } from '../models/cart.model';

export class CartsApi {
  constructor(private readonly request: APIRequestContext) {}

  async createCart(): Promise<APIResponse> {
    return this.request.post('/carts');
  }

  async addProduct(cartId: string, item: CartItemRequest): Promise<APIResponse> {
    return this.request.post(`/carts/${cartId}`, {
      data: item,
    });
  }

  async getCart(cartId: string): Promise<APIResponse> {
    return this.request.get(`/carts/${cartId}`);
  }

  async updateQuantity(cartId: string, item: CartItemRequest): Promise<APIResponse> {
    return this.request.put(`/carts/${cartId}/product/quantity`, {
      data: item,
    });
  }

  async deleteCart(cartId: string): Promise<APIResponse> {
    return this.request.delete(`/carts/${cartId}`);
  }
}
