import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { Cartpage } from '../pages/CartPage';
import { OrderPage } from '../pages/OrderPage';

type MyFixtures = {
    homePage: HomePage;
    productPage: ProductPage;
    cartPage: Cartpage;
    orderPage: OrderPage;
};

export const test = base.extend<MyFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    productPage:async({page},use)=>{
        await use(new ProductPage(page));
    },
    cartPage:async({page},use)=>{
        await use(new Cartpage(page));
    },
    orderPage:async({page},use)=>{
        await use(new OrderPage(page));
    },
    
});export {expect} from '@playwright/test';