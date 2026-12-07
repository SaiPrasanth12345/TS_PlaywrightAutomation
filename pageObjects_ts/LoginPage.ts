import { type Page, type Locator } from '@playwright/test'

//export file - In Typescript , we use "export" keyword instead of -  module.exports = {LoginPage};
export class LoginPage {
    page: Page;
    userEmail: Locator;
    userpwd: Locator;
    loginBtn: Locator;

    constructor(page: Page) {
        this.userEmail = page.locator("input#userEmail");
        this.userpwd = page.locator("input#userPassword");
        this.loginBtn = page.locator("input[class*='login-btn']");
        this.page = page;
    }

    //Login function
    async validLogin(username: string, passsword: string) {
        await this.userEmail.fill(username);
        await this.userpwd.fill(passsword);
        await this.loginBtn.click();

        // sometimes failing to wait till loading all elements
        await this.page.waitForLoadState('load');
    }
}