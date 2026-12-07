const { test, expect } = require('@playwright/test');
let storageWebContect;


test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    const email = "abad@gmail.com";
    const userEmail = page.locator("input#userEmail");
    const userpwd = page.locator("input#userPassword");
    const loginBtn = page.locator("input[class*='login-btn']");
    const products = page.locator("div.card-body");

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("Title: " + await page.title());

    // Login is perfomed through network & local storage using API

    await userEmail.fill(email);
    await userpwd.fill('P@ssword1');
    await loginBtn.click();
    await products.first().waitFor();

    // Storage the browser session state to the json file
    // every time delete the file and run, the nly state.json is correcctly populated.
    await context.storageState({ path: 'state.json' });

    // Creating a webContext with the session state from json file-
    //  so the new page created contains all the streage details -cookies, tokens, etc...
    storageWebContect = await browser.newContext({ storageState: 'state.json' });
})


//async(page) is not required, as we wll be using the storageWebContect to create a page
test('Login', async () => {
    const page = await storageWebContect.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    console.log("Title: " + await page.title());

    // No login required, as he session state already contains the details of token & login
    const products = page.locator("div.card-body");
    await products.first().waitFor();
    const prodCount = await products.count();
    console.log('prodCount: ' + prodCount);
    await expect(products).toHaveCount(3);
});

// to add a Fake response - 
// In My orders page, we have many orders, 
// but we will fake the response to be empty 
test('Fake Response - Empty MyOrder Page', async () => {
    const page = await storageWebContect.newPage();

    const fakeRespopnse = { data: [], message: "No Orders" };
    let payload = JSON.stringify(fakeRespopnse);
    const myOrders =  page.locator("button[routerlink*='myorders']");
    const noOrdersMsg = page.locator("div[class*='mt-4']");

    await page.goto("https://rahulshettyacademy.com/client");

    // Like the test method, we have URL, route Logic
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            // get the origional reponse for the above request
            const response = await page.request.fetch(route.request());

            // Using fulfill method, change the response
            // & insert the empy order payload
            await route.fulfill({
                response,
                payload,
            });
        });

    await myOrders.click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await noOrdersMsg.textContent());
});