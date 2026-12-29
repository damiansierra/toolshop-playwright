import { test as base, expect } from '@playwright/test';

import { AuthApi } from '../endpoints/auth.api';
import { CartsApi } from '../endpoints/carts.api';
import { ProductsApi } from '../endpoints/products.api';

interface ApiFixtures {
  productsApi: ProductsApi;
  authApi: AuthApi;
  cartsApi: CartsApi;
  cartId: string;
}

export const test = base.extend<ApiFixtures>({
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request));
  },

  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },

  cartsApi: async ({ request }, use) => {
    await use(new CartsApi(request));
  },

  cartId: async ({ cartsApi }, use) => {
    const cartId = await base.step('Create a temporary shopping cart', async () => {
      const response = await cartsApi.createCart();

      expect(response.status()).toBe(201);

      const body: unknown = await response.json();

      if (
        typeof body !== 'object' ||
        body === null ||
        !('id' in body) ||
        typeof body.id !== 'string' ||
        !/^[a-zA-Z0-9]+$/.test(body.id)
      ) {
        throw new Error('Invalid cart creation response');
      }

      return body.id;
    });

    try {
      await use(cartId);
    } finally {
      await base.step('Delete the temporary shopping cart', async () => {
        const response = await cartsApi.deleteCart(cartId);

        expect(response.status()).toBe(204);
      });
    }
  },
});

export { expect };
