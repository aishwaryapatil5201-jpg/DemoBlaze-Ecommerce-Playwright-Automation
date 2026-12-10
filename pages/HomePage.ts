
import { Page, Locator } from '@playwright/test';

// HomePage class contains all homepage locators and actions
export class HomePage {

    // Declare Page and Locator variables
    readonly page!: Page;
    readonly homeLink!: Locator;
    readonly cartLink!: Locator;
    readonly loginLink!: Locator;
    readonly signupLink!: Locator;
    readonly catagoryLink!: Locator;
    readonly MobileLink!: Locator;
    readonly LaptopLink!: Locator;
    readonly MonitorsLink!: Locator;
    readonly productName!: Locator;

    // Constructor initializes the Page object and locators
    constructor(page: Page) {
        this.page = page;

        // Identify homepage navigation links
        this.homeLink = page.getByRole('link', { name: 'Home' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.signupLink = page.getByRole('link', { name: 'Sign up' });

        // Identify product category links
        this.catagoryLink = page.getByRole('link', { name: 'Categories' });
        this.MobileLink = page.getByRole('link', { name: 'Phones' });
        this.LaptopLink = page.getByRole('link', { name: 'Laptops' });
        this.MonitorsLink = page.getByRole('link', { name: 'Monitors' });

        // Identify product name and product link
        this.productName = page.getByRole('link', { name: 'Samsung galaxy s6' });

    }

    // Navigate to DemoBlaze homepage
    async navigateToHomePage() {
        await this.page.goto('https://www.demoblaze.com/');
    }

    // Verify Home navigation link visibility
    async verifyHomePageLink() {
        return await this.homeLink.isVisible();
    }

    // Verify Cart navigation link visibility
    async verifyCartLink() {
        return await this.cartLink.isVisible();
    }

    // Verify Login navigation link visibility
    async verifyLoginLink() {
        return await this.loginLink.isVisible();
    }

    // Verify Signup navigation link visibility
    async verifySignupLink() {
        return await this.signupLink.isVisible();
    }

    // Verify Categories link visibility
    async verifyCategoryLink() {
        return await this.catagoryLink.isVisible();
    }

    // Click on Phones category
    async verifyMobileLink() {
        await this.MobileLink.click();
    }

    // Verify Laptops category link visibility
    async verifyLaptopLink() {
        return await this.LaptopLink.isVisible();
    }

    // Verify Monitors category link visibility
    async verifyMonitorsLink() {
        return await this.MonitorsLink.isVisible();
    }

    // Verify Samsung Galaxy S6 product name visibility
    async verifyProductName() {
        return await this.productName.isVisible();
    }

}
