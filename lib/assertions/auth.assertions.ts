import { expect } from '@playwright/test';

import type { LoginResponse } from '../models/auth.model';

export function assertLoginResponse(body: unknown): asserts body is LoginResponse {
  if (
    typeof body !== 'object' ||
    body === null ||
    !('access_token' in body) ||
    !('token_type' in body) ||
    !('expires_in' in body)
  ) {
    throw new Error('Missing required login response properties');
  }

  expect(typeof body.access_token).toBe('string');
  expect(typeof body.token_type).toBe('string');
  expect(typeof body.expires_in).toBe('number');

  if (
    typeof body.access_token !== 'string' ||
    typeof body.token_type !== 'string' ||
    typeof body.expires_in !== 'number'
  ) {
    throw new Error('Invalid login response property types');
  }

  expect(body.access_token.trim().length).toBeGreaterThan(0);
  expect(body.token_type.toLowerCase()).toBe('bearer');
  expect(body.expires_in).toBeGreaterThan(0);
}
