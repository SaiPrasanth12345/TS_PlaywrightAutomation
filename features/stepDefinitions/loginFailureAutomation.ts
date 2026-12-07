import { Given, When, Then } from '@cucumber/cucumber'
import { Locator, expect } from '@playwright/test';


Given('Login to the Ecommerce Website', async function () {
    await this.page.goto(this.URL);
    console.log("Title: " + await this.page.title());
});


When('Login with the {string} and {string}', async function (username: string, passwordvalue: string) {
    const uname: Locator = this.page.locator("label[for='username']~input");
    const password: Locator = this.page.locator("label[for='password']~input");
    const chkbox: Locator = this.page.locator("input[type='checkbox']");
    const signIn: Locator = this.page.locator("input#signInBtn");

    await uname.fill(username);
    await password.fill(passwordvalue);

    if (!(await chkbox.isChecked())) {
        console.log('checkbox Unchecked');
        await chkbox.click();
        console.log('Checkbox status :' + await chkbox.isChecked() ? 'checkbox Checked' : 'checkbox Unchecked');
    }
    await signIn.click();
});

Then('validate the error message displayed {string}', async function (errorMessage: string) {
    const error: Locator = this.page.locator("form#login-form>div[class*='alert-danger']");

    // gets false as it doesn't wait for the time to load the error message
    console.log("Error message present: " + await error.isVisible());

    // will wait until the error message is loaded
    console.log("error Message: " + await error.textContent());
    await expect(error).toContainText(errorMessage);
});

