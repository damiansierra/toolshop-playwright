import { expect, test } from '@playwright/test';

test('should navigate to the login page from the home page', async ({ page }) => {
  await test.step('Open the home page', async () => {
    await page.goto('/');
  });

  await test.step('Click the Sign in link', async () => {
    await page.getByRole('link', { name: 'Sign in', exact: true }).click();
  });

  await test.step('Verify the login page is displayed', async () => {
    await expect(page).toHaveURL('/auth/login');
    await expect(page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
  });
});
