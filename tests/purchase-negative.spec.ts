
import { test, expect } from '../fixtures/basefixture';
import { orderData } from '../test-data/orderData';

test('user cannot purchase without entering name', async ({ page, homePage, cartPage, orderPage }) => {

    // Step 1: Navigate to DemoBlaze
    await homePage.navigateToHomePage();

    // Step 2: Select Samsung Galaxy S6
    await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

    // Step 3: Handle Add to Cart alert
    const dialogPromise = page.waitForEvent('dialog');
    await page.getByRole('link', { name: 'Add to cart' }).click();

    const dialog = await dialogPromise;
    expect(dialog.message()).toContain('Product added');
    await dialog.accept();

    // Step 4: Open Cart
    await cartPage.clickOnCartLink();
    await expect(page).toHaveURL(/cart\.html/);

    // Step 5: Verify product is displayed in Cart
    await expect(cartPage.productName).toHaveText('Samsung galaxy s6');

    // Step 6: Click Place Order
    await cartPage.clickOnPlaceOrderButton();

    // Step 7: Fill the form with an empty name
    await orderPage.fillPlaceOrderForm(
        '',
        '',
        orderData.city,
        orderData.creditCard,
        orderData.month,
        orderData.year
    );

    // Step 8: Handle validation alert while clicking Purchase
const validationPromise = page.waitForEvent('dialog');

await Promise.all([
    orderPage.clickOnPurchaseButton(),
    validationPromise.then(async (dialog) => {
        expect(dialog.message()).toContain('Please fill out Name and Creditcard.');
        await dialog.accept();
    })
]);

    // Step 10: Verify purchase confirmation does not appear
    await expect(page.getByText('Thank you for your purchase!')).not.toBeVisible();

});
 