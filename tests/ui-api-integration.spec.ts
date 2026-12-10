
import { test, expect } from '@playwright/test';

test('UI and API integration - Add product to cart', async ({ page, request }) => {

    // Step 1: Open DemoBlaze website
    await page.goto('https://www.demoblaze.com/');

    // Step 2: Select Samsung Galaxy S6
    await page.getByText('Samsung galaxy s6', { exact: true }).click();

    // Step 3: Wait for product details page
    await expect(page.getByText('Add to cart')).toBeVisible();

    // Step 4: Handle browser alert
    page.once('dialog', async dialog => {
        await dialog.accept();
    });

    // Step 5: Listen for the Add to Cart API response
    const apiResponsePromise = page.waitForResponse(response =>
        response.url().includes('/addtocart') &&
        response.request().method() === 'POST'
    );

    // Step 6: Add product through UI
    await page.getByText('Add to cart', { exact: true }).click();

    // Step 7: Capture and validate API response
    const apiResponse = await apiResponsePromise;

    expect(apiResponse.status()).toBe(200);

    console.log('Add to Cart API Status:', apiResponse.status());

    // Step 8: Open cart through UI
    await page.getByText('Cart', { exact: true }).click();

    // Step 9: Verify product in cart
    await expect(
        page.getByText('Samsung galaxy s6', { exact: true })
    ).toBeVisible();

});
