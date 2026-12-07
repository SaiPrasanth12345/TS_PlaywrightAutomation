import { chromium } from '@playwright/test';
import * as pw from '@playwright/test'
import { expect } from '@playwright/test';
import { POManager } from '../../pageObjects_ts/POManager';
import { Before, BeforeAll, AfterStep, Status, ITestCaseHookParameter, After } from '@cucumber/cucumber';
import { setDefaultTimeout } from '@cucumber/cucumber';

//cucumber timeout - Time taken to complete each step - Given, when,Then
// Deafult 5 seconds, now increased to 60 seconds 
setDefaultTimeout(60 * 1000);


// for the non - negative scenarios
Before({ tags: 'not @negative' }, async function () {
    //this.browser = await chromium.launch();
    this.browser = await pw.chromium.launch({headless: false});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.poManager = new POManager(this.page, expect);

    //Playwright timeout - timeout for actions - like click, fill, etc.. {default : 30 seconds}
    this.page.setDefaultTimeout(45 * 1000);

    //Playwright timeout - timeout for Page navigation - like goto, page.goback(), reload etc.. {default : 30 seconds}
    this.page.setDefaultNavigationTimeout(45 * 1000);
})

// runs only for negative or validation tag scanario
Before({ tags: '@negative or @validation' }, async function () {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.URL = "https://rahulshettyacademy.com/loginpagePractise/";

    //Playwright timeout - timeout for actions - like click, fill, etc.. {default : 30 seconds}
    this.page.setDefaultTimeout(45 * 1000);
})

// runs for scenarios with all tags
Before(async function ({ gherkinDocument, pickle }: ITestCaseHookParameter) {
    console.log("Feature Name from TS File:" + gherkinDocument.feature?.name);
    console.log("Scenario Name from TS File:" + pickle.name);

    // or you can use this below function if you dont want to import direct objects
    //Before(async function (testHook: ITestCaseHookParameter) {
    // console.log("Feature Name:" + testHook.gherkinDocument.feature?.name);
    // console.log("Scenario Name:" + testHook.pickle.name);

});

// For after hook reverse order, order 2 runs first, then order 1
After({order: 2}, async function ({ result }: ITestCaseHookParameter) {
    // If scenario is failed
    if (result?.status === Status.FAILED) {
        this.page.screenshot({ path: 'features/failedscreenshots_ts.png' });
    }
})

After({order: 1}, async function () {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
}) 
