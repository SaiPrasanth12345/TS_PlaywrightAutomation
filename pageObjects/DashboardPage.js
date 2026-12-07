class DashboardPage {

    constructor(page, expect) {
        this.page = page;
        this.expect = expect;
        this.products = page.locator("div.card-body");
        this.shoppingCart = page.locator("button>i[class*='shopping-cart']~label");
    }

    async searcProductandAddToCart(productName) {
        // sometimes failing to wait till loading all elements
        await this.page.waitForLoadState('load');

        //Count() doesn't wait for products to load, so adding wait to load the first element
        await this.products.first().waitFor();
        const prodCount = await this.products.count();
        console.log('prodCount: ' + prodCount);
        await this.expect(this.products).toHaveCount(3);

        for (let i = 0; i < prodCount; i++) {
            // chaining loactor - locator becomes div.card-body b
            const prodName = await this.products.nth(i).locator(" b").textContent();
            console.log('prodName: ' + prodName);

            if (prodName === productName) {
                // Add to cart - button is text which CSS doesn't support finding loactor by test
                // so, we can use playwright text locator -just give the text
                await this.products.nth(i).locator("text=  Add To Cart").click();
                console.log('Product addded to Cart');
                break;
            }
        }
    }

    async validateShoppingCartCount(productCount) {
        await this.expect(this.shoppingCart).toContainText(productCount);
    }

    async clickShoppingCart() {
        await this.shoppingCart.click();
    }
}

module.exports = {DashboardPage};