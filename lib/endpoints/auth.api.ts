import type { APIRequestContext, APIResponse } from '@playwright/test';

import type { LoginRequest } from '../models/auth.model';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  async login(credentials: LoginRequest): Promise<APIResponse> {
    return this.request.post('/users/login', {
      data: credentials,
    });
  }

  async getCurrentUser(accessToken?: string): Promise<APIResponse> {
    return this.request.get('/users/me', {
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    });
  }
}
