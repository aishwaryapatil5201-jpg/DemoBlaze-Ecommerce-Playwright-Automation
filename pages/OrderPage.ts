import{Page,Locator} from '@playwright/test';

export class OrderPage {
    readonly page: Page;
    readonly placeOrderModal: Locator;
     readonly nameInput: Locator;      
     readonly countryInput: Locator;   
     readonly cityInput: Locator;      
     readonly creditcardInput: Locator;
     readonly monthInput: Locator;     
     readonly yearInput: Locator;      
     readonly purchaseButton!: Locator; 

     constructor(page: Page) {
 this.page = page;
 this.placeOrderModal = page.locator('#orderModal');
 this.nameInput = this.placeOrderModal.locator('#name');
 this.countryInput = this.placeOrderModal.locator('#country');
 this.cityInput = this.placeOrderModal.locator('#city');
 this.creditcardInput = this.placeOrderModal.locator('#card');
 this.monthInput = this.placeOrderModal.locator('#month');
 this.yearInput = this.placeOrderModal.locator('#year');
 this.purchaseButton = this.placeOrderModal.getByRole('button', { name: 'Purchase' });      


     }
      async fillPlaceOrderForm(name: string, country: string, city: string, creditCard: string, month: string, year: string) {
     await this.nameInput.fill(name);            
     await this.countryInput.fill(country);      
     await this.cityInput.fill(city);            
     await this.creditcardInput.fill(creditCard);
     await this.monthInput.fill(month);          
     await this.yearInput.fill(year);            
     }
     async clickOnPurchaseButton(){
        await this.purchaseButton.click();
     }
 }                                               