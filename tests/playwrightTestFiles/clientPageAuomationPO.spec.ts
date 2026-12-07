//const { text } = require('node:stream/consumers');
import {test, expect, Locator} from '@playwright/test';
import { POManager } from '../../pageObjects_ts/POManager.ts';
import { LoginPage } from '../../pageObjects_ts/LoginPage.ts';
import { DashboardPage } from '../../pageObjects_ts/DashboardPage.ts';
import { MyCartPage } from '../../pageObjects_ts/MyCartPage.ts';
import { PaymentShippingPage } from '../../pageObjects_ts/PaymentShippingPage.ts';
import { OrderCompletionPage } from '../../pageObjects_ts/OrderCompletionPage.ts';
import { MyOrdersPage } from '../../pageObjects_ts/myOrdersPage.ts';
import { OrderSummaryPage } from '../../pageObjects_ts/OrderSummaryPage.ts';

// Import interface->  convret to TS Oject(JSON>parse)
import {clientPageAutomationPOTestData} from './testdataInterface';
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

test('Client Page Automation using getBy Locators', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("Title: " + await page.title());

    const reqProduct: string = "iphone 13 pro";
    const email: string = "abad@gmail.com";
    const userEmail: Locator = page.getByPlaceholder("email@example.com");
    const userpwd: Locator = page.getByPlaceholder("enter your passsword");
    const loginBtn:Locator = page.getByRole("button", { name: 'login' });

    const products:Locator = page.locator("div.card-body");
    const shoppingCart:Locator = page.locator("button>i[class*='shopping-cart']~label");


    await userEmail.fill(email);
    await userpwd.fill('P@ssword1');
    await loginBtn.click();

    // sometimes failing to wait till loading all elements
    page.waitForLoadState('load');
    //Count() doesn't wait fr products to load, so adding wait to load the first element
    await products.first().waitFor();
    const prodCount:number = await products.count();
    console.log('prodCount: ' + prodCount);
    await expect(products).toHaveCount(3);

    products.filter({ hasText: reqProduct }).getByRole("button", { name: ' Add To Cart' }).click();


    await expect(shoppingCart).toContainText('1');
    await shoppingCart.click();

    // you can also write a element in the page to wait for to wait for loading of cart page
    page.locator("div.cart").waitFor();

});

test('Date Locators', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");

    const date:string = "25";
    const month:any = "7";
    const currMonth:number = Number(month) - 1;
    const year:string = "2028";

    await page.locator("div[class='react-date-picker__inputGroup']").click();
    await page.locator("button.react-calendar__navigation__label").click();
    await page.locator("button.react-calendar__navigation__label").click();
    await page.locator("button.react-calendar__decade-view__years__year").getByText(year).click();
    await page.locator("button.react-calendar__year-view__months__month").nth(month - 1).click();
    await page.locator("button[class='react-calendar__tile react-calendar__month-view__days__day']").getByText(date).click();
    let dateChoosed1:any = await page.locator("div[class='react-date-picker__inputGroup']>input[name='date']").inputValue();
    console.log("dateChoosed1 before Date: " + dateChoosed1);
    dateChoosed1 = new Date(dateChoosed1);

    console.log("dateChoosed1: " + dateChoosed1);
    // get day
    console.log("Day1: " + await dateChoosed1.getDate());

    // get month - will start from monnth 0 , so adding +1
    const monthVal1: number = await Number(dateChoosed1.getMonth()) + 1;
    console.log("Month1: " + (monthVal1));

    // to validate 2 constans - use expect(a).tobe(b)
    await expect(monthVal1).toBe(Number(month));

    // get year
    console.log("Year1: " + await dateChoosed1.getFullYear());


    await page.goto("https://demoqa.com/automation-practice-form");
    await page.locator("#dateOfBirthInput").click();
    await page.locator("select.react-datepicker__year-select").selectOption(year);
    await page.locator("select.react-datepicker__month-select").selectOption({ value: String(Number(month) - 1) });
    await page.locator("div[class='react-datepicker__day react-datepicker__day--0" + date + "']").click();
    let dateChoosed: any = await page.locator("#dateOfBirthInput").inputValue();
    console.log("dateChoosed before Date: " + dateChoosed);
    dateChoosed = new Date(dateChoosed);

    console.log("dateChoosed: " + dateChoosed);
    // get day
    console.log("Day: " + await dateChoosed.getDate());

    // get month - will start from monnth 0 , so adding +1
    const monthVal:number = await Number(dateChoosed.getMonth());
    console.log("Month: " + (monthVal + 1));
    // get year
    console.log("Year: " + dateChoosed.getFullYear());
    await page.pause();
});




