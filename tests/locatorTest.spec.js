const{test, expect} = require('@playwright/test');

test('Playwright Locators', async({page}) => {
    await page.goto("https://demoqa.com/automation-practice-form");

    //Get By label
    // we can use either click() or check() method to select radio/ checkbox
    //await page.getByLabel("Male").first().check();
    await page.getByRole("radio", {name:'Male'}).first().check();
    await page.getByLabel("Sports").check();
    await page.getByLabel("Reading").check();
    await page.getByLabel("Music").check();
    await page.getByLabel("Music").uncheck();

    await page.getByPlaceholder("First Name").fill("Charlie");
    await page.getByPlaceholder("Last Name").fill("Bob");
    await page.getByPlaceholder("Mobile Number").fill("8888888888");
    // Get By Role - Button with name Submit
    await page.getByRole("button", {name: 'Submit'}).click();
    // Get By Text - searches with textContent()
    console.log("Submitted: "+ await page.getByText("Thanks for submitting the form").isVisible());

    //Link
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByRole("link", {name:'Shop'}).click();
    
    //locator chaining
    await page.locator("app-card").filter({hasText: "Samsung Note 8"}).getByRole("button", {name: "Add "}).click();

});
