import { test, expect } from '@mobilewright/test';

test('app launches and shows catalog screen', async ({ screen }) => {
  // The Sauce Labs My Demo App opens to a product catalog
  await expect(screen.getByText('Products')).toBeVisible();
});

test('can add first product to cart', async ({ screen }) => {
  // Tap the first product
  await screen.getByTestId('product_title').first().tap();
  // Add to cart
  await screen.getByText('Add To Cart').tap();
  // Verify cart badge shows 1 item
  await expect(screen.getByTestId('cart_badge')).toHaveText('1');
});

test('login with valid credentials', async ({ screen }) => {
  // Navigate to menu → Login
  await screen.getByTestId('tab_menu').tap();
  await screen.getByText('Login').tap();
  // Enter credentials (standard_user / secret_sauce)
  await screen.getByTestId('input_field_username').fill('bob@example.com');
  await screen.getByTestId('input_field_password').fill('10203040');
  await screen.getByText('Login').tap();
  // Should land back on catalog
  await expect(screen.getByText('Products')).toBeVisible();
});