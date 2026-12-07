import {test, expect, type Locator, type Page, type Expect} from '@playwright/test';

//converted part of Order Summary page to typescript
class orderSumaryPage{
    page: Page;
    expect : Expect;
    orderSumary: Locator;
    viewOrderId: Locator;

    constructor(page: Page, expect:Expect) {
        this.page = page;
        this.expect = expect;
        this.orderSumary = this.page.locator("div.email-title");
        this.viewOrderId = this.page.locator("div.col-text.-main");
    }

    async validateOrderPresentInOrderSummary(orderId: string) {
        //Insead of element.loadfor() - used textContent() waits till page is loaded
        const ordersPage = await this.orderSumary.textContent();
        await this.expect(this.orderSumary).toHaveText(" order summary ");
        await this.expect(this.viewOrderId).toHaveText(orderId);
    }

}