
import { test, expect } from '../fixtures/basefixture';

test('Verify Home Page Links and Product Navigation', async ({ page, homePage}) => {

    // Navigate to homepage
    await page.goto('https://www.demoblaze.com/');

    // Verify homepage navigation links
    expect(await homePage.verifyHomePageLink()).toBeTruthy();
    expect(await homePage.verifyCartLink()).toBeTruthy();
    expect(await homePage.verifyLoginLink()).toBeTruthy();
    expect(await homePage.verifySignupLink()).toBeTruthy();

    // Verify categories
    expect(await homePage.verifyCategoryLink()).toBeTruthy();

    // Click Phones category
    await page.getByRole('link', { name: 'Phones' }).click();

    // Verify other category links
    expect(await homePage.verifyLaptopLink()).toBeTruthy();
    expect(await homePage.verifyMonitorsLink()).toBeTruthy();

    // Select product
    await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();


});
