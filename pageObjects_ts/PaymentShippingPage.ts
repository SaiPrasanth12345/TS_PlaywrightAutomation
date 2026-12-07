import { type Page, type Locator, type Expect } from '@playwright/test'

export class PaymentShippingPage {

    page: Page;
    expect: Expect;
    creditCard: Locator;
    couponText: Locator;
    couponBtn: Locator;
    couponApplied: Locator;
    emailBox: Locator;
    countryText: Locator;
    placeOrder: Locator;

    constructor(page: Page, expect: Expect) {
        this.page = page;
        this.expect = expect;
        this.creditCard = this.page.locator("div[class*='cc active']");
        this.couponText = page.locator("input[name='coupon']");
        this.couponBtn = page.locator("button:has-text('Apply Coupon')");
        this.couponApplied = page.locator("p:has-text('* Coupon Applied')");
        this.emailBox = page.locator("div[class*='user__name']>input");
        this.countryText = page.locator("input[placeholder='Select Country']");
        this.placeOrder = page.locator("a[class*='submit']");
    }

    async clickCreditCard() {
        //click on Credit card in Payment Section
        await this.creditCard.click();
    }

    async applyCopoun(copounText: string) {
        //coupon
        await this.couponText.fill(copounText);
        await this.couponBtn.click();
        await this.couponText.locator("~p").waitFor();
    }

    async validateCopounApplied() {
        await this.expect(this.couponApplied).toBeVisible();
    }

    async addShippingInformation(email: string, country: string) {
        // email & country
        console.log("Email: " + await this.emailBox.inputValue());
        await this.expect(this.emailBox).toHaveValue(email);
        await this.countryText.pressSequentially("IND");
        const country1: string = ' '+country;
        await this.page.locator("button span:has-text('"+country1+"')").last().click();
        //await page.locator("button span:has-text(' India')").last().click();
        await this.expect(this.countryText).toHaveValue(country);
    }

    async clickplaceOrderBtn() {
        //Place order
        await this.placeOrder.click();
    }

}

// module.exports = {PaymentShippingPage};