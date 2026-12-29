import type { APIRequestContext, APIResponse } from '@playwright/test';

type ProductFilters = {
  readonly by_brand?: string;
};

export class ProductsApi {
  constructor(private readonly request: APIRequestContext) {}

  async getProducts(filters: ProductFilters = {}): Promise<APIResponse> {
    return this.request.get('/products', {
      params: filters,
    });
  }

  async getProductById(productId: string): Promise<APIResponse> {
    return this.request.get(`/products/${productId}`);
  }
}
