class OrderSummaryPage {

    constructor(page, expect) {
        this.page = page;
        this.expect = expect;
        this.orderSumary = this.page.locator("div.email-title");
        this.viewOrderId = this.page.locator("div.col-text.-main");
    }

    async validateOrderPresentInOrderSummary(orderId) {
        //Insead of element.loadfor() - used textContent() waits till page is loaded
        const ordersPage = await this.orderSumary.textContent();
        await this.expect(this.orderSumary).toHaveText(" order summary ");
        await this.expect(this.viewOrderId).toHaveText(orderId);
    }

}

module.exports = {OrderSummaryPage};