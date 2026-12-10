import { test, expect } from '../fixtures/basefixture';

test('Verify Product Navigation and Add to Cart', async ({
    homePage,
    productPage,
    page
}) => {

    await homePage.navigateToHomePage();

    // Click Samsung Galaxy S6
    await homePage.productName.waitFor();
    const productUrl = await homePage.productName.getAttribute('href');
    if (!productUrl) {
        throw new Error('Samsung galaxy s6 product link has no href');
    }
    await page.goto(new URL(productUrl, page.url()).toString());

    // Verify product name
    await expect(productPage.productName).toHaveText('Samsung galaxy s6');

    // Handle JavaScript alert
    page.once('dialog', dialog => dialog.accept());

    // Add product to cart
    await productPage.clickAddToCartButton();

});