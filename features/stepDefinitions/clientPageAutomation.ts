import { Given, When, Then } from '@cucumber/cucumber';
//import { expect, chromium, Page } from '@playwright/test';
//import { POManager } from '../../pageObjects_ts/POManager';

Given('Login to the Ecommerce Website using {string} and {string}',
    async function (email: string, passsword: string) {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        console.log("Title: " + await this.page.title());

        //Login Page code
        let loginPage = this.poManager.getLoginPage();
        loginPage.validLogin(email, passsword);
        console.log('Printing Logged in from .ts File');
    });

// Removing timeout as, global timeout is added in Hooks
// When('Add a product {string} to the cart', {timeout: 100*1000}, async function (reqProduct) {
When('Add a product {string} to the cart', async function (reqProduct) {
    let dashboardPage = this.poManager.getDashboardPage();
    await dashboardPage.searcProductandAddToCart(reqProduct);
    await dashboardPage.validateShoppingCartCount('1');
    await dashboardPage.clickShoppingCart();
});

Then('Verify the product {string} is displayed in the cart', async function (reqProduct) {
    let myCartPage = this.poManager.getMyCartPagePage();
    await myCartPage.validateProductPresentinCart(reqProduct);
    await myCartPage.clickCheckoutBtn();
});

Then('Enter valid details & place the order', async function () {
    let paymentShippingPage = this.poManager.getPaymentShippingPage();
    let email: string = "abad@gmail.com";
    let copoun: string = "rahulshettyacademy";
    let country: string = "India";

    await paymentShippingPage.clickCreditCard();
    await paymentShippingPage.applyCopoun(copoun);
    await paymentShippingPage.validateCopounApplied();
    await paymentShippingPage.addShippingInformation(email, country);
    await paymentShippingPage.clickplaceOrderBtn();
});

Then('Verify the order {string} present in the Order History Page', async function (reqProduct) {
    let orderCompletionPage = this.poManager.getOrderCompletionPage();
    let orderCompletionPageTitle: string = " Thankyou for the order. ";

    await orderCompletionPage.validateOrderCompletionTitle(orderCompletionPageTitle);
    this.orderId = await orderCompletionPage.getOrderId();
    await orderCompletionPage.validateOrderInOrderCompletionPage(reqProduct);
});

When('Navigate to the Order Summary Page', async function () {
    let myOrdersPage = this.poManager.getMyOrdersPage();
    await myOrdersPage.myOrdersClick();
    await myOrdersPage.viewOrder(this.orderId);
});

Then('Verify the order present in the Order Summary Page', async function () {
    let orderSummaryPage = this.poManager.getOrderSummaryPage();
    await orderSummaryPage.validateOrderPresentInOrderSummary(this.orderId);
});