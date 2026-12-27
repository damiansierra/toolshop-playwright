import { expect, test } from '@playwright/test';

test('should navigate to the login page from the home page', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Sign in', exact: true }).click();

  await expect(page).toHaveURL('/auth/login');
  await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
});
