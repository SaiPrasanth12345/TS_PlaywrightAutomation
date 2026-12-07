import { type Page, type Locator, type Expect } from '@playwright/test'

export class MyOrdersPage {
    page: Page;
    expect: Expect;
    myOrders: Locator;
    orderRow: Locator;

    constructor(page: Page, expect: Expect) {
        this.page = page;
        this.expect = expect;
        this.myOrders = this.page.locator("button[routerlink*='myorders']");
        this.orderRow = this.page.locator("tr.ng-star-inserted");
    }

    async myOrdersClick() {
        await this.myOrders.click();
        await this.orderRow.first().waitFor();
    }

    async viewOrder(orderId: any) {
        const orderrowCount: number = await this.orderRow.count();

        for (let i:number = 0; i < orderrowCount; i++) {
            // Find the order in the list & click on View button for the give OrderId
            if (await this.orderRow.nth(i).locator("th").textContent() === orderId) {
                //click on View Button
                await this.orderRow.nth(i).locator("button:has-text('View')").click();
                break;
            }
        }
    }

}