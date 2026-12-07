import { type Page, type Locator, type Expect } from '@playwright/test'

export class OrderCompletionPage{

    page: Page;
    expect: Expect;
    orderSubmitted: Locator;
    orderIdLoc: Locator;
    orderProduct: Locator;

    constructor (page:Page, expect:Expect) {
        this.page = page;
        this.expect = expect;
        this.orderSubmitted = this.page.locator("h1.hero-primary");
        this.orderIdLoc= this.page.locator("label.ng-star-inserted");
        this.orderProduct = this.page.locator("td[class*='product-info-column m-3']>div.title");
    }

    async validateOrderCompletionTitle(orderCompletionPageTitle: string) {
        //Place order & get all order history
        await this.expect(this.orderSubmitted).toHaveText(orderCompletionPageTitle);
    }

    async getOrderId(): string {
        let orderId:string = await this.orderIdLoc.textContent();
        console.log("Order Id: " + orderId);
        orderId = orderId.replaceAll("|", "").trim();
        console.log("Order Id: " + orderId);
        return orderId;
    }

    async validateOrderInOrderCompletionPage(reqProduct: string) {
        await this.expect(this.orderProduct).toHaveText(reqProduct);
    }

}