//const { text } = require('node:stream/consumers');
import {test, expect} from '@playwright/test';
import { POManager } from '../pageObjects_ts/POManager.ts';
import { LoginPage } from '../pageObjects_ts/LoginPage.ts';
import { DashboardPage } from '../pageObjects_ts/DashboardPage.ts';
import { MyCartPage } from '../pageObjects_ts/MyCartPage.ts';
import { PaymentShippingPage } from '../pageObjects_ts/PaymentShippingPage.ts';
import { OrderCompletionPage } from '../pageObjects_ts/OrderCompletionPage.ts';
import { MyOrdersPage } from '../pageObjects_ts/myOrdersPage.ts';
import { OrderSummaryPage } from '../pageObjects_ts/OrderSummaryPage.ts';


// Import interface->  convret to TS Oject(JSON>parse)
import {clientPageAutomationPOTestData} from './playwrightTestFiles/testdataInterface';

const testDataset: clientPageAutomationPOTestData[] = 
            require('./clientPageAutomationPOTestData.json');

// run the whole test for the each json in array of testDataset using for loop - it will run for 3 times wit different data
// Update the Name of the test, as playwright gives error for same test name for different tests.
// Use ${} to update the product dynamically & Use `` marks instead of ''.
// Added @Run for the some Test cases (for some TC in spec.js files) to run from cmd using grep method.

for (let testData of testDataset) {
    test(`@Run Client Page Automation for product - ${testData.reqProduct}`, async ({page}) => {
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        console.log("Title: " + await page.title());

        //The below Test data is passed from object - testData
        const reqProduct:string = testData.reqProduct;
        const email:string = testData.email;
        const copoun:string = testData.copoun;
        const country:string = testData.country;
        const orderCompletionPageTitle:string = testData.orderCompletionPageTitle;
        let orderId: string;

        // Objects for the Pages
        const poManager: POManager= new POManager(page, expect);
        const loginPage: LoginPage = poManager.getLoginPage();
        const dashboardPage : DashboardPage = poManager.getDashboardPage();
        const myCartPage :MyCartPage = poManager.getMyCartPagePage();
        const paymentShippingPage: PaymentShippingPage = poManager.getPaymentShippingPage();
        const orderCompletionPage: OrderCompletionPage = poManager.getOrderCompletionPage();
        const myOrdersPage: MyOrdersPage = poManager.getMyOrdersPage();
        const orderSummaryPage: OrderSummaryPage = poManager.getOrderSummaryPage();

        await loginPage.validLogin(testData.email, testData.password);
        await dashboardPage.searcProductandAddToCart(testData.reqProduct);
        await dashboardPage.validateShoppingCartCount('1');
        await dashboardPage.clickShoppingCart();

        await myCartPage.validateProductPresentinCart(reqProduct);
        await myCartPage.clickCheckoutBtn();

        await paymentShippingPage.clickCreditCard();
        await paymentShippingPage.applyCopoun(copoun);
        await paymentShippingPage.validateCopounApplied();
        await paymentShippingPage.addShippingInformation(email, country);
        await paymentShippingPage.clickplaceOrderBtn();

        await orderCompletionPage.validateOrderCompletionTitle(orderCompletionPageTitle);
        orderId = await orderCompletionPage.getOrderId();
        await orderCompletionPage.validateOrderInOrderCompletionPage(reqProduct);

        await myOrdersPage.myOrdersClick();
        await myOrdersPage.viewOrder(orderId);
        await orderSummaryPage.validateOrderPresentInOrderSummary(orderId);
    });
}



