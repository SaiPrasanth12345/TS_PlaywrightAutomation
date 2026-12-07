const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
// const playwright = require('@playwright/test');
// const { POManager } = require('../../pageObjects/POManager.js');

// Each step takes only 5 seconds to execute, if a step is exceeding 5s, then it fails with timeout exception
// So, adding the below timeout if it takes more than 5 seconds, (timeout in ms) - add this {timeout : 10*1000}
Given('Login to the Ecommerce Website using {string} and {string}', {timeout : 10*1000}, 
    async function (email, password) {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        console.log("Title: " + await this.page.title());

        // actual code
        const loginPage = this.poManager.getLoginPage();
        await loginPage.validLogin(email, password);
    });

When('Add a product {string} to the cart', async function (reqProduct) {
    const dashboardPage = this.poManager.getDashboardPage();
    await dashboardPage.searcProductandAddToCart(reqProduct);
    await dashboardPage.validateShoppingCartCount('1');
    await dashboardPage.clickShoppingCart();
});

Then('Verify the product {string} is displayed in the cart', async function (reqProduct) {
    const myCartPage = this.poManager.getMyCartPagePage();
    await myCartPage.validateProductPresentinCart(reqProduct);
    await myCartPage.clickCheckoutBtn();
});

Then('Enter valid details & place the order', async function () {
    let email = "abad@gmail.com";
    let copoun = "rahulshettyacademy";
    let country = "India";

    const paymentShippingPage = this.poManager.getPaymentShippingPage();
    await paymentShippingPage.clickCreditCard();
    await paymentShippingPage.applyCopoun(copoun);
    await paymentShippingPage.validateCopounApplied();
    await paymentShippingPage.addShippingInformation(email, country);
    await paymentShippingPage.clickplaceOrderBtn();
});

Then('Verify the order {string} present in the Order History Page', async function (reqProduct) {
    const orderCompletionPage = this.poManager.getOrderCompletionPage();
    let orderCompletionPageTitle = " Thankyou for the order. ";

    await orderCompletionPage.validateOrderCompletionTitle(orderCompletionPageTitle);
    this.orderId = await orderCompletionPage.getOrderId();
    await orderCompletionPage.validateOrderInOrderCompletionPage(reqProduct);
});

When('Navigate to the Order Summary Page', async function () {
    const myOrdersPage = this.poManager.getMyOrdersPage();
    await myOrdersPage.myOrdersClick();
    await myOrdersPage.viewOrder(this.orderId);
});

Then('Verify the order present in the Order Summary Page', async function () {
     const orderSummaryPage = this.poManager.getOrderSummaryPage();
     await orderSummaryPage.validateOrderPresentInOrderSummary(this.orderId);
});