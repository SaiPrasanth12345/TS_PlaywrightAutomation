const { test, expect } = require('@playwright/test');
const { text } = require('node:stream/consumers');

//import All Pages here
const { POManager } = require('../pageObjects/POManager.js');

// Importing test data file -> converting to string (JSON.stringfy) -> convret to JS Oject(JSON>parse)
const testDataset = JSON.parse(JSON.stringify(require('../tests/clientPageAutomationPOTestData.json')));

// run the whole test for the each json in array of testDataset using for loop - it will run for 3 times wit different data
// Update the Name of the test, as playwright gives error for same test name for different tests.
// Use ${} to update the product dynamically & Use `` marks instead of ''.
// Added @Run for the some Test cases (for some TC in spec.js files) to run from cmd using grep method.

for (let testData of testDataset) {
    test(`@Run Client Page Automation for product - ${testData.reqProduct}`, async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        console.log("Title: " + await page.title());

        //The below Test data is passed from object - testData
        const reqProduct = testData.reqProduct;
        const email = testData.email;
        
        const copoun = testData.copoun;
        const country = testData.country;
        const orderCompletionPageTitle = testData.orderCompletionPageTitle;
        let orderId;

        // Objects for the Pages
        const poManager = new POManager(page, expect);
        const loginPage = poManager.getLoginPage();
        const dashboardPage = poManager.getDashboardPage();
        const myCartPage = poManager.getMyCartPagePage();
        const paymentShippingPage = poManager.getPaymentShippingPage();
        const orderCompletionPage = poManager.getOrderCompletionPage();
        const myOrdersPage = poManager.getMyOrdersPage();
        const orderSummaryPage = poManager.getOrderSummaryPage();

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

        /* const userEmail = page.locator("input#userEmail");
           const userpwd = page.locator("input#userPassword");
           const loginBtn = page.locator("input[class*='login-btn']");
        */

        /*
        const products = page.locator("div.card-body");
        const shoppingCart = page.locator("button>i[class*='shopping-cart']~label");
        const cartProduct = page.locator("div.cartSection h3");
        //const checkOutBtn = page.locator("li.totalRow button[type='button']");
        const checkOutBtn = page.locator("button:has-text('Checkout')");
        const creditCard = page.locator("div[class*='cc active']");
        const couponText = page.locator("input[name='coupon']");
        const couponBtn = page.locator("button:has-text('Apply Coupon')");
        const couponApplied = page.locator("p:has-text('* Coupon Applied')");
        const emailBox = page.locator("div[class*='user__name']>input");
        const countryText = page.locator("input[placeholder='Select Country']");
        const placeOrder = page.locator("a[class*='submit']");
        const orderSubmitted = page.locator("h1.hero-primary");
        const orderIdLoc= page.locator("label.ng-star-inserted");
        const orderProduct = page.locator("td[class*='product-info-column m-3']>div.title");
        const myOrders = page.locator("button[routerlink*='myorders']");
        const orderRow = page.locator("tr.ng-star-inserted");
        const orderSumary = page.locator("div.email-title");
        const viewOrderId = page.locator("div.col-text.-main");
    
        // use the bewlo validLogin method
        await userEmail.fill(email);
        await userpwd.fill('P@ssword1');
        await loginBtn.click(); 
    
        // you can also write a element in the page to wait for to wait for loading of cart page
        page.locator("div.cart").waitFor();
    
        //page.locator("h3:has-text('iphone 13 pro')").isVisible() -> we can use attribute & has-text to get the locator
        await expect(cartProduct).toContainText(reqProduct);
        await checkOutBtn.click();
        await creditCard.click();
    
        //coupon
        await couponText.fill('rahulshettyacademy');
        await couponBtn.click();
        await couponText.locator("~p").waitFor();
        await expect(couponApplied).toBeVisible();
    
        // email & country
        console.log("Email: "+await emailBox.inputValue());
        await expect(emailBox).toHaveValue(email);
        await countryText.pressSequentially("IND");
        await page.locator("button span:has-text(' India')").last().click();
        await expect(countryText).toHaveValue("India");
    
        //Place order & get all order history
        await placeOrder.click();
        
        await expect(orderSubmitted).toHaveText(" Thankyou for the order. ");
        let orderId = await orderIdLoc.textContent();
        console.log("Order Id: " + orderId);
        orderId = orderId.replaceAll("|", "").trim();
        console.log("Order Id: " + orderId);
        await expect(orderProduct).toHaveText(reqProduct);
        
        
        //myOrders page
        await myOrders.click();
        await orderRow.first().waitFor();
        const orderrowCount = await orderRow.count();
        
    
        for(let i=0; i< orderrowCount; i++){
            if(await orderRow.nth(i).locator("th").textContent() === orderId){
                //click on View Button
                await orderRow.nth(i).locator("button:has-text('View')").click();
                break;
            }
        }
        
    
        // View Orders Page
        //no need to write new element.loadfor() - as textContent() waits till page is loaded
        console.log("---- In ViewOrders Page ----");
        const ordersPage = await orderSumary.textContent();
        await expect(orderSumary).toHaveText(" order summary ");
        await expect(viewOrderId).toHaveText(orderId);
        */
    });
}

test('Client Page Automation using getBy Locators', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("Title: " + await page.title());

    const reqProduct = "iphone 13 pro";
    const email = "abad@gmail.com";
    const userEmail = page.getByPlaceholder("email@example.com");
    const userpwd = page.getByPlaceholder("enter your passsword");
    const loginBtn = page.getByRole("button", { name: 'login' });

    const products = page.locator("div.card-body");
    const shoppingCart = page.locator("button>i[class*='shopping-cart']~label");


    await userEmail.fill(email);
    await userpwd.fill('P@ssword1');
    await loginBtn.click();

    // sometimes failing to wait till loading all elements
    page.waitForLoadState('load');
    //Count() doesn't wait fr products to load, so adding wait to load the first element
    await products.first().waitFor();
    const prodCount = await products.count();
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

    const date = "25";
    const month = "7";
    const currMonth = Number(month) - 1;
    const year = "2028";

    await page.locator("div[class='react-date-picker__inputGroup']").click();
    await page.locator("button.react-calendar__navigation__label").click();
    await page.locator("button.react-calendar__navigation__label").click();
    await page.locator("button.react-calendar__decade-view__years__year").getByText(year).click();
    await page.locator("button.react-calendar__year-view__months__month").nth(month - 1).click();
    await page.locator("button[class='react-calendar__tile react-calendar__month-view__days__day']").getByText(date).click();
    let dateChoosed1 = await page.locator("div[class='react-date-picker__inputGroup']>input[name='date']").inputValue();
    console.log("dateChoosed1 before Date: " + dateChoosed1);
    dateChoosed1 = new Date(dateChoosed1);

    console.log("dateChoosed1: " + dateChoosed1);
    // get day
    console.log("Day1: " + await dateChoosed1.getDate());

    // get month - will start from monnth 0 , so adding +1
    const monthVal1 = await Number(dateChoosed1.getMonth()) + 1;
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
    let dateChoosed = await page.locator("#dateOfBirthInput").inputValue();
    console.log("dateChoosed before Date: " + dateChoosed);
    dateChoosed = new Date(dateChoosed);

    console.log("dateChoosed: " + dateChoosed);
    // get day
    console.log("Day: " + await dateChoosed.getDate());

    // get month - will start from monnth 0 , so adding +1
    const monthVal = await Number(dateChoosed.getMonth());
    console.log("Month: " + (monthVal + 1));
    // get year
    console.log("Year: " + await dateChoosed.getFullYear());


    await page.pause();

});




