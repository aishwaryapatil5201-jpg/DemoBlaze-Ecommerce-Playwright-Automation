import{Page,Locator} from '@playwright/test';

export class ProductPage{
    readonly page!:Page;
    readonly productName!:Locator;
    readonly addToCartButton!:Locator;

    constructor (page:Page){
        this.page=page;
        this.productName=page.locator('#tbodyid h2.name');
        this.addToCartButton=page.getByRole('link', { name: 'Add to cart' });
    }
    async verifyProductName(){
        return await this.productName.isVisible();
    }
    async clickAddToCartButton(){
        await this.addToCartButton.click();
    }
}