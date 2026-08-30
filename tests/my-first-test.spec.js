const { test, expect } = require('@playwright/test');

test.describe('SauceDemo E-Commerce Automated Test Suite', () => {

  test('User should successfully log in and add an item to the shopping cart', async ({ page }) => {

    // Step 1: Navigate to the application URL
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Fill in the login credentials
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    // Step 3: Click the Login button
    await page.locator('#login-button').click();

    // Step 4: Verify navigation to the inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Step 5: Add an item to the cart
    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    // Step 6: Verify the cart badge count reflects the added item
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

  });

});