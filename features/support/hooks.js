const playwright = require('@playwright/test');
const { POManager } = require('../../pageObjects/POManager.js');
const { expect } = require('@playwright/test');
const { Before, BeforeAll, AfterStep, Status } = require('@cucumber/cucumber');

// BeforeAll(async function ({gherkinDocument}) {
//     console.log("Feature Name:" + await gherkinDocument.feature.name);
// });

Before({timeout : 100*1000}, async function ({gherkinDocument, pickle}) {
    // Launching browser in headed mode
    const browser = await playwright.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page, expect);

    console.log("Feature Name:" + gherkinDocument.feature.name);
    //console.log("Tags:" + gherkinDocument.feature.tags);
    
    //pickle refers to scenario
    console.log("Scenario Name:" + pickle.name);
});

AfterStep (async function ({result}) {
   if(result.status === Status.FAILED) {
    console.log("Error message: "+ result.message)
    await this.page.screenshot({path: 'features/failedscreenshots.png'});
   }
});