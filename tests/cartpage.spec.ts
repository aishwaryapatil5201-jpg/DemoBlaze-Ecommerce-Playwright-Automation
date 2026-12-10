import { test, expect } from '@playwright/test';
import { Cartpage } from '../pages/CartPage';

test.describe('Cart Page Tests', () => {

    test('Verify user can open cart and click Place Order', async ({ page }) => {

        // Navigate to application
        await page.goto('https://www.demoblaze.com/');

        // Add a product to cart
        await page.getByRole('link', { name: 'Samsung galaxy s6', exact: true }).click();

        const dialogPromise = page.waitForEvent('dialog');
        await page.getByRole('link', { name: 'Add to cart' }).click();
        const dialog = await dialogPromise;
        expect(dialog.message()).toContain('Product added');
        await dialog.accept();


        // Create Cartpage object
        const cartPage = new Cartpage(page);

        // Click on Cart link
        await cartPage.clickOnCartLink();

        // Verify cart page is displayed
        await expect(page).toHaveURL("https://www.demoblaze.com/cart\.html");

        // Verify Place Order button is visible
        await expect(cartPage.placeOrderButton).toBeVisible();

        // Click Place Order button
        await cartPage.clickOnPlaceOrderButton();

    });

});