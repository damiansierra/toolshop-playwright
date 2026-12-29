import { validateProductsResponse } from '../../lib/assertions/products.assertions';
import { expect, test } from '../../lib/fixtures/api.fixture';

test('should return a paginated list of products', async ({ productsApi }) => {
  const response = await test.step('Retrieve products', async () => {
    return productsApi.getProducts();
  });

  const body = await validateProductsResponse(response);

  await test.step('Validate pagination consistency', async () => {
    const { current_page, data, from, last_page, per_page, to, total } = body;

    expect(current_page).toBe(1);
    expect(per_page).toBeGreaterThan(0);
    expect(total).toBeGreaterThan(0);
    expect(last_page).toBe(Math.ceil(total / per_page));

    expect(data).toHaveLength(Math.min(per_page, total));
    expect(from).toBe(1);
    expect(to).toBe(data.length);
  });
});

test('should return only products from the requested brand', async ({ productsApi }) => {
  const brand = await test.step('Select an existing product brand', async () => {
    const response = await productsApi.getProducts();
    const body = await validateProductsResponse(response);

    const [product] = body.data;

    if (!product) {
      throw new Error('Cannot select a brand from an empty product list');
    }

    return product.brand;
  });

  const response = await test.step(`Filter products by brand: ${brand.name}`, async () => {
    return productsApi.getProducts({ by_brand: brand.id });
  });

  const body = await validateProductsResponse(response);

  await test.step('Verify all returned products belong to the requested brand', async () => {
    expect(body.data.length).toBeGreaterThan(0);

    for (const product of body.data) {
      expect(product.brand.id).toBe(brand.id);
    }
  });
});

test('should return 404 for a nonexistent product', async ({ productsApi }) => {
  const nonexistentProductId = '0'.repeat(26);

  const response = await test.step('Request a nonexistent product', async () => {
    return productsApi.getProductById(nonexistentProductId);
  });

  await test.step('Validate the HTTP status and content type', async () => {
    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toMatch(/^application\/json(?:\s*;|$)/i);
  });

  await test.step('Validate the error response', async (step) => {
    const body: unknown = await response.json();

    expect(body).toMatchObject({
      message: 'Requested item not found',
    });

    await step.attach('Error response', {
      body: JSON.stringify(body, null, 2),
      contentType: 'application/json',
    });
  });
});
