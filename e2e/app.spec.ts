import { expect, test } from '@playwright/test';

test('abre a tela de login', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-login')).toContainText('Eleição Eletrônica');
});
