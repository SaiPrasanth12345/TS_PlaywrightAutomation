import { type Page, type Locator, Expect } from '@playwright/test'

export class MyCartPage {

    page: Page;
    expect: Expect;
    cartBtn: Locator;
    cartProduct: Locator;
    checkOutBtn: Locator;

    constructor(page: Page, expect: Expect) {
        this.page = page;
        this.expect = expect;
        this.cartBtn = page.locator("div.cart");
        this.cartProduct = page.locator("div.cartSection h3");
        this.checkOutBtn = page.locator("button:has-text('Checkout')");
    }

    async validateProductPresentinCart(reqProduct: string) {
        // writing a element in the page to wait for to wait for loading of cart page
        await this.cartBtn.waitFor();

        //page.locator("h3:has-text('iphone 13 pro')").isVisible() ->
        //  we can use attribute & has-text to get the locator
        await this.expect(this.cartProduct).toContainText(reqProduct);
    }

    async clickCheckoutBtn() {
        await this.cartBtn.waitFor();
        await this.checkOutBtn.click();
    }

}