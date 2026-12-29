import { type APIResponse, expect, test } from '@playwright/test';

import type { ProductsResponse } from '../models/product.model';

function assertProductsResponse(body: unknown): asserts body is ProductsResponse {
  expect(body).toMatchObject({
    current_page: expect.any(Number),
    data: expect.any(Array),
    last_page: expect.any(Number),
    per_page: expect.any(Number),
    total: expect.any(Number),
  });

  if (typeof body !== 'object' || body === null || !('data' in body) || !Array.isArray(body.data)) {
    throw new Error('Expected a paginated products response');
  }

  expect(body).toHaveProperty('from');
  expect(body).toHaveProperty('to');

  for (const field of ['from', 'to'] as const) {
    const value: unknown = Reflect.get(body, field);

    if (value !== null) {
      expect(value).toEqual(expect.any(Number));
    }
  }

  for (const product of body.data) {
    expect(product).toMatchObject({
      id: expect.any(String),
      name: expect.any(String),
      description: expect.any(String),
      price: expect.any(Number),
      is_location_offer: expect.any(Boolean),
      is_rental: expect.any(Boolean),
      in_stock: expect.any(Boolean),
      is_eco_friendly: expect.any(Boolean),
      product_image: {
        id: expect.any(String),
        by_name: expect.any(String),
        by_url: expect.any(String),
        source_name: expect.any(String),
        source_url: expect.any(String),
        file_name: expect.any(String),
        title: expect.any(String),
      },
      category: {
        id: expect.any(String),
        name: expect.any(String),
        slug: expect.any(String),
      },
      brand: {
        id: expect.any(String),
        name: expect.any(String),
      },
    });

    expect(product).toHaveProperty('co2_rating');

    if (product.co2_rating !== null) {
      expect(product.co2_rating).toEqual(expect.any(String));
    }
  }
}

export async function validateProductsResponse(response: APIResponse): Promise<ProductsResponse> {
  await test.step('Validate the HTTP status and content type', async () => {
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/^application\/json(?:\s*;|$)/i);
  });

  return test.step('Validate the products response schema', async (step) => {
    const body: unknown = await response.json();

    assertProductsResponse(body);

    await step.attach('Products response summary', {
      body: JSON.stringify(
        {
          status: response.status(),
          currentPage: body.current_page,
          total: body.total,
          products: body.data.map(({ id, name, price, brand }) => ({
            id,
            name,
            price,
            brand: brand.name,
          })),
        },
        null,
        2,
      ),
      contentType: 'application/json',
    });

    return body;
  });
}
