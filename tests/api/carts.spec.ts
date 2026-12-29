import { validateProductsResponse } from '../../lib/assertions/products.assertions';
import { buildCartItem } from '../../lib/builders/cart.builder';
import { expect, test } from '../../lib/fixtures/api.fixture';

test('should add a product and update its quantity in a shopping cart', async ({
  productsApi,
  cartsApi,
  cartId,
}) => {
  const productId = await test.step('Select an available product', async () => {
    const response = await productsApi.getProducts();
    const body = await validateProductsResponse(response);

    const product = body.data.find(
      (item) => item.in_stock && !item.is_rental && item.name !== 'Thor Hammer',
    );

    if (!product) {
      throw new Error('No suitable product available');
    }

    return product.id;
  });

  const item = buildCartItem(productId);

  await test.step('Add a product to the shopping cart', async () => {
    const response = await cartsApi.addProduct(cartId, item);

    expect(response.status()).toBe(200);
  });

  await test.step('Verify the product was added to the cart', async () => {
    const response = await cartsApi.getCart(cartId);

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();

    expect(body).toMatchObject({
      id: cartId,
      cart_items: [
        {
          product_id: productId,
          quantity: 1,
        },
      ],
    });
  });

  const updatedItem = buildCartItem(productId, { quantity: 2 });

  await test.step('Update the product quantity', async () => {
    const response = await cartsApi.updateQuantity(cartId, updatedItem);

    expect(response.status()).toBe(200);
  });

  await test.step('Verify the updated product quantity', async (step) => {
    const response = await cartsApi.getCart(cartId);

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();

    await step.attach('Updated shopping cart', {
      body: JSON.stringify(body, null, 2),
      contentType: 'application/json',
    });

    expect(body).toMatchObject({
      id: cartId,
      cart_items: [
        {
          product_id: productId,
          quantity: 2,
        },
      ],
    });
  });
});
