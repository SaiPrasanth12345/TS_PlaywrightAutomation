const { test, expect, request } = require('@playwright/test');
const { APIutils } = require('./utils/APIutils');

// adding token as global variable
// let token;
// let orderId;
let response;

test.beforeAll(async () => {
    console.log('Inside Before All Method - ');

    const loginPayload = { userEmail: "abad@gmail.com", userPassword: "P@ssword1" };
    const orderPayload = { orders: [{ country: "Argentina", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

    const apiContext = await request.newContext();
    const apiUtils = new APIutils(apiContext, loginPayload);
    // API call to generate token & create order 
    response = await apiUtils.createOrder(orderPayload);
});

// removed all the comments & just present with simple API calls - 
// See below test at Endof page - Client Page Automation - Actual for origional code & API replacement
test('Client Page Automation with API', async ({ page }) => {

    const products = page.locator("div.card-body");
    const myOrders = page.locator("button[routerlink*='myorders']");
    const orderRow = page.locator("tr.ng-star-inserted");
    const orderSumary = page.locator("div.email-title");
    const viewOrderId = page.locator("div.col-text.-main");
   
    console.log('---------Injecting Token into Local Storage in Network tab --------');

    //Adding the token into the netwotk logs in local storage
    // we are using javascript to add the token
    await page.addInitScript(value => {

        // adding value in the token attribute
        // get the value from the API response
        window.localStorage.setItem('token', value);

        // 2nd variable -token will set to value & get applied in the local storage
    }, response.token);

    //Login is skipped as we have added the js code above
    await page.goto("https://rahulshettyacademy.com/client");
    console.log("Title: " + await page.title());

    // sometimes failing to wait till loading all elements
    page.waitForLoadState('load');
    //Count() doesn't wait fr products to load, so adding wait to load the first element
    await products.first().waitFor();
    const prodCount = await products.count();
    console.log('prodCount: ' + prodCount);
    await expect(products).toHaveCount(3);

    // Used Order API above to create order in Before All Method
    //myOrders page
    await myOrders.click();
    await orderRow.first().waitFor();
    const orderrowCount = await orderRow.count();

    for (let i = 0; i < orderrowCount; i++) {
        // get the order ID from API response
        if (await orderRow.nth(i).locator("th").textContent() === response.orderId) {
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
    await expect(viewOrderId).toHaveText(response.orderId);
});


// Actual Client Page Automation methos with code & API replacement
test('@Run Client Page Automation - Actual method with replacement', async ({ page }) => {

    const reqProduct = "iphone 13 pro";
    const email = "abad@gmail.com";
    const userEmail = page.locator("input#userEmail");
    const userpwd = page.locator("input#userPassword");
    const loginBtn = page.locator("input[class*='login-btn']");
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
    const orderIdLoc = page.locator("label.ng-star-inserted");
    const orderProduct = page.locator("td[class*='product-info-column m-3']>div.title");
    const myOrders = page.locator("button[routerlink*='myorders']");
    const orderRow = page.locator("tr.ng-star-inserted");
    const orderSumary = page.locator("div.email-title");
    const viewOrderId = page.locator("div.col-text.-main");

    // await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    // console.log("Title: "+ await page.title());

    // Login is perfomed through network & local storage using API
    /*
    await userEmail.fill(email);
    await userpwd.fill('P@ssword1');
    await loginBtn.click();
    */

    console.log('---------Injecting Token into Local Storage in Network tab --------');

    console.log("Token: "+ response.token);
    //Adding the token into the netwotk logs in local storage
    // we are using javascript to add the token
    await page.addInitScript(value => {

        // adding value in the token attribute
        // get the value from the API response
        window.localStorage.setItem('token', value);

        // 2nd variable -token will set to value & get applied in the local storage
    }, response.token);

    //Login is skipped as we have added the js code above
    await page.goto("https://rahulshettyacademy.com/client");
    console.log("Title: " + await page.title());

    // sometimes failing to wait till loading all elements
    page.waitForLoadState('load');
    //Count() doesn't wait fr products to load, so adding wait to load the first element
    await products.first().waitFor();
    const prodCount = await products.count();
    console.log('prodCount: ' + prodCount);
    await expect(products).toHaveCount(3);

    // Used Order API above to perform the below Actions

    /*
    for(let i=0; i<prodCount; i++) {
        // chaining loactor - locator becomes div.card-body b
        const prodName = await products.nth(i).locator(" b").textContent();
        console.log('prodName: '+ prodName);

        if(prodName === reqProduct) {
            // Add to cart - button is text which CSS doesn't support finding loactor by test
            // so, we can use playwright text locator -just give the text
            await products.nth(i).locator("text=  Add To Cart").click();
            console.log('Product addded to Cart');
            break;
        }
    }

    await expect(shoppingCart).toContainText('1');
    await shoppingCart.click();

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

    */

    //myOrders page
    await myOrders.click();
    await orderRow.first().waitFor();
    const orderrowCount = await orderRow.count();

    for (let i = 0; i < orderrowCount; i++) {
        // get the order ID from API response
        if (await orderRow.nth(i).locator("th").textContent() === response.orderId) {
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
    await expect(viewOrderId).toHaveText(response.orderId);
});