class LoginPage{

    constructor(page) {
        this.userEmail = page.locator("input#userEmail");
        this.userpwd = page.locator("input#userPassword");
        this.loginBtn = page.locator("input[class*='login-btn']");
        this.page = page;
    }

    //Login function
    async validLogin(username, passsword){
        await this.userEmail.fill(username);
        await this.userpwd.fill(passsword);
        await this.loginBtn.click();

        // sometimes failing to wait till loading all elements
        await this.page.waitForLoadState('load');
    }

}

//export this file
module.exports = {LoginPage};