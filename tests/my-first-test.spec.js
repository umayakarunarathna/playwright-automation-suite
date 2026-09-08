const { test, expect } = require('@playwright/test');

test.describe('SauceDemo E-Commerce Automated Test Suite', () => {

  // Test 1: Positive Test - Successful Login & Add to Cart
  test('User should successfully log in and add an item to the shopping cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
  });

  // Test 2: Negative Test - Invalid Login Error Check
  test('User should see an error message with invalid credentials', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');
    await page.locator('#login-button').click();

    const errorMessage = page.locator('[data-test="error"]');

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
  });

  // Test 3: Full End-to-End (E2E) Checkout Flow
  test('User should complete the full checkout process successfully', async ({ page }) => {
    // Step 1: Login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Step 2: Add item to cart and navigate to Cart Page
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();

    // Step 3: Click Checkout
    await page.locator('#checkout').click();

    // Step 4: Fill User Details in Checkout Form
    await page.locator('#first-name').fill('John');
    await page.locator('#last-name').fill('Doe');
    await page.locator('#postal-code').fill('10100');
    await page.locator('#continue').click();

    // Step 5: Finish Checkout
    await page.locator('#finish').click();

    // Step 6: Assertion - Verify Order Complete Success Message
    const completeHeader = page.locator('.complete-header');
    await expect(completeHeader).toHaveText('Thank you for your order!');


  });


  // Task 4: Product Sorting Test
  test('User should be able to sort products', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Select 'Price (low to high)' option from dropdown
    await page.locator('.product_sort_container').selectOption('lohi');

    // Verify first item is Sauce Labs Onesie ($7.99)
    const firstItemName = page.locator('.inventory_item_name').first();
    await expect(firstItemName).toHaveText('Sauce Labs Onesie');
  });
});