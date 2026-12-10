import { Page, Locator } from '@playwright/test';

export class Cartpage {
    readonly page: Page;
    readonly cartLink: Locator;
    readonly placeOrderButton: Locator;
    readonly productName: Locator;
   

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.getByRole('link', { name: 'Cart', exact: true });
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.productName = page.locator('#tbodyid tr td:nth-child(2)');
    }

    async clickOnCartLink() {
        await this.cartLink.click();
    }

    async clickOnPlaceOrderButton() {
        await this.placeOrderButton.click();
    }
}