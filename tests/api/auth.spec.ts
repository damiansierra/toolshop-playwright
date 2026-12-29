import { randomUUID } from 'node:crypto';

import { assertLoginResponse } from '../../lib/assertions/auth.assertions';
import { expect, test } from '../../lib/fixtures/api.fixture';
import type { LoginRequest } from '../../lib/models/auth.model';

test.use({ trace: 'off' });

test('should authenticate and retrieve the current user', async ({ authApi }) => {
  const credentials = await test.step('Load login credentials', async () => {
    const email = process.env.TOOLSHOP_EMAIL;
    const password = process.env.TOOLSHOP_PASSWORD;

    if (!email || !password) {
      throw new Error('TOOLSHOP_EMAIL and TOOLSHOP_PASSWORD are required');
    }

    return { email, password } satisfies LoginRequest;
  });

  const loginResponse = await test.step('Authenticate the user', async () => {
    return authApi.login(credentials);
  });

  const accessToken = await test.step('Validate login and extract the access token', async () => {
    expect(loginResponse.status()).toBe(200);
    expect(loginResponse.headers()['content-type']).toMatch(/^application\/json(?:\s*;|$)/i);

    const body: unknown = await loginResponse.json();

    assertLoginResponse(body);

    return body.access_token;
  });

  const userResponse = await test.step('Retrieve the authenticated user', async () => {
    return authApi.getCurrentUser(accessToken);
  });

  await test.step('Verify the authenticated user identity', async () => {
    expect(userResponse.status()).toBe(200);
    expect(userResponse.headers()['content-type']).toMatch(/^application\/json(?:\s*;|$)/i);

    const body: unknown = await userResponse.json();

    if (typeof body !== 'object' || body === null || !('email' in body)) {
      throw new Error('Missing email in the current user response');
    }

    expect(body.email === credentials.email).toBe(true);
  });
});

test('should reject invalid login credentials', async ({ authApi }) => {
  const credentials: LoginRequest = {
    email: `invalid-${randomUUID()}@example.invalid`,
    password: randomUUID(),
  };

  const response = await test.step('Submit invalid login credentials', async () => {
    return authApi.login(credentials);
  });

  await test.step('Verify authentication is rejected', async () => {
    expect(response.status()).toBe(401);

    const body: unknown = await response.json();

    expect(body).toMatchObject({
      error: 'Unauthorized',
    });
  });
});

test('should reject access to the current user without authentication', async ({ authApi }) => {
  const response = await test.step('Request the current user without a token', async () => {
    return authApi.getCurrentUser();
  });

  await test.step('Verify unauthenticated access is rejected', async () => {
    expect(response.status()).toBe(401);
  });
});
