const {test, expect} = require('@playwright/test');
const { request } = require('node:http');
let storageWebContect;

test('intercpet and Overide URL', async({browser}) => {
    const context = await browser.newContext();
    storageWebContect = await browser.newContext({ storageState: 'state.json' });
    const page = await storageWebContect.newPage();
    const newURL = "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6";

    await page.goto("https://rahulshettyacademy.com/client");
    const myOrders =  page.locator("button[routerlink*='myorders']");
    await myOrders.click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => {
            //overriding the URL
            route.continue({url: newURL})
        }
    );

    await page.locator("button:has-text('View')").first().click();

    const notAuthLocaor= page.locator("p.blink_me");
    console.log(await notAuthLocaor.textContent());
    expect(notAuthLocaor).toHaveText('You are not authorize to view this order');
});

test.only('To stop/abort the request Trigger', async({browser}) => {
    const context = await browser.newContext();
    storageWebContect = await browser.newContext({ storageState: 'state.json' });
    const page = await storageWebContect.newPage();

    // To abort the call to the Image URL's -> So the UI looks withut any images
    // So for the {png,jpg,jpeg} immages types, the request is blocked.
    await page.route('**/*.{png,jpg,jpeg}', route => {
        route.abort();
    });

    //We can add a listner that can listen to all the request & response 
    // that are triggered to load the page. So if we print them, 
    // we can get to know if any event got failure/ if any URL id not triggered
    page.on('request', request => {console.log("Request URL: "+ request.url())});
    page.on('response', response => {console.log("Response URL: "+ response.url() +
        " Response Status: "+ response.status())});

    await page.goto("https://rahulshettyacademy.com/client");
    const myOrders =  page.locator("button[routerlink*='myorders']");
    await myOrders.click();
});

