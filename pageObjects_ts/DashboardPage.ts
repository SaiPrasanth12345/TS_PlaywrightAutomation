import { type Page, type Locator, type Expect } from '@playwright/test'

export class DashboardPage {

    page: Page;
    expect: Expect;
    products: Locator;
    shoppingCart: Locator;

    constructor(page: Page, expect: Expect) {
        this.page = page;
        this.expect = expect;
        this.products = page.locator("div.card-body");
        this.shoppingCart = page.locator("button>i[class*='shopping-cart']~label");
    }

    async searcProductandAddToCart(productName: string) {
        // sometimes failing to wait till loading all elements
        await this.page.waitForLoadState('load');

        //Count() doesn't wait for products to load, so adding wait to load the first element
        await this.products.first().waitFor();
        const prodCount: number = await this.products.count();
        console.log('prodCount: ' + prodCount);
        await this.expect(this.products).toHaveCount(3);

        for (let i = 0; i < prodCount; i++) {
            // chaining loactor - locator becomes div.card-body b
            // Adding both "string|null" because if locator not found, then it will be NULL
            const prodName: string | null = await this.products.nth(i).locator(" b").textContent();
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

    async validateShoppingCartCount(productCount: string) {
        await this.expect(this.shoppingCart).toContainText(productCount);
    }

    async clickShoppingCart() {
        await this.shoppingCart.click();
    }
}

//module.exports = { DashboardPage };