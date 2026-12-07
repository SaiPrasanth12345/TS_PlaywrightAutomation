const {test, expect} = require('@playwright/test');

test('Get Title', async({browser}) => {
    const context = browser.newContext();
    const page = browser.newPage();
    await page.goto("https://www.google.com/");
});

test('Using Page global fixture', async({page}) => {
    await page.goto("https://www.google.com");
    console.log("Title: "+ await page.title());

    await page.locator("textarea[aria-label='Search']").fill('Playwright Tesing');
    await page.locator("div[jsname='VlcLAe'] input[value='Google Search']").click();
    console.log("Search Title: "+ await page.title());
    
});

test('Playwright Actions - Invalid Login', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log("Title: "+ await page.title());

    const uname = page.locator("label[for='username']~input");
    const password = page.locator("label[for='password']~input");
    const chkbox = page.locator("input[type='checkbox']");
    const signIn = page.locator("input#signInBtn");
    const error = page.locator("form#login-form>div[class*='alert-danger']");

    await uname.fill('rahulshettyacademy123');
    await password.fill('Learning@830$3mK2234');

    if(!(await chkbox.isChecked())) {
        console.log('checkbox Unchecked');
        await chkbox.click();
        console.log('Checkbox status :' + await chkbox.isChecked() ? 'checkbox Checked' : 'checkbox Unchecked');
    }
    await signIn.click();

    // gets fals as it doesn't wait for the time to load the error message
    console.log("Error message present" + await error.isVisible());

    // will wait until the error message is loaded
    console.log("error Message:"+ await error.textContent());
    await expect(error).toContainText("Incorrect username/password");
    
});

test('Playwright Actions - Valid Login', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log("Title: "+ await page.title());

    const uname = page.locator("label[for='username']~input");
    const password = page.locator("label[for='password']~input");
    const chkbox = page.locator("input[type='checkbox']");
    const signIn = page.locator("input#signInBtn");
    const error = page.locator("form#login-form>div[class*='alert-danger']");
    const productTitle = page.locator("h4.card-title");

    await uname.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');

    if(!(await chkbox.isChecked())) {
        console.log('checkbox Unchecked');
        await chkbox.click();
        console.log('Checkbox status :' + await chkbox.isChecked() ? 'checkbox Checked' : 'checkbox Unchecked');
    }
    await signIn.click();

    console.log("First: "+ await productTitle.first().textContent());
    console.log("nth: "+ await productTitle.nth(1).textContent());
    console.log("Last: "+ await productTitle.last().textContent());
    console.log("All: " + await productTitle.allTextContents());
});

test('Client Register', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/register");
    console.log("Title: "+ await page.title());

    const uname = page.locator("input[formcontrolname='firstName']");
    const drpdown = page.locator("select[formcontrolname='occupation']");
    const maleRadio = page.locator("input[type='radio'][value='Male']");
    const femaleRadio = page.locator("input[type='radio'][value='Female']");
    const register = page.locator("input[value='Register']");

    await uname.fill('assasfa');

    await drpdown.selectOption('2: Student');

    if(!(awaileRadio.isChecked())) {
        console.log('checkbox Unchecked');
        await maleRadio.click();
        console.log('male radio status :' + await maleRadio.isChecked() ? 'checkbox Checked' : 'checkbox Unchecked');
        console.log('female Radio status :' + await femaleRadio.isChecked() ? 'checkbox Checked' : 'checkbox Unchecked');
    }
    await register.click();
});

test('Get all Products title', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("Title: "+ await page.title());

    const userEmail = page.locator("input#userEmail");
    const userpwd = page.locator("input#userPassword");
    const loginBtn = page.locator("input[class*='login-btn']");
    const prodTitle = page.locator("div.card-body>h5>b");

    await userEmail.fill('abad@gmail.com');
    await userpwd.fill('P@ssword1');
    await loginBtn.click();

    //here empty value is diaplyed as allTextContents() doesn't wait for xpath th load
    console.log("All: " + await prodTitle.allTextContents());
    console.log("First: "+ await prodTitle.first().textContent());
    console.log("nth: "+ await prodTitle.nth(1).textContent());
    console.log("Last: "+ await prodTitle.last().textContent());

    //here all the values is diaplyed with allTextContents() - 
    // as wait happened during the - prodTitle.first().textContent(),
    //  so all produts got loaded, so we dont get any emty vaue here
    console.log("All: " + await prodTitle.allTextContents());
});

test('Dynamic Load- for products', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("Title: "+ await page.title());

    const userEmail = page.locator("input#userEmail");
    const userpwd = page.locator("input#userPassword");
    const loginBtn = page.locator("input[class*='login-btn']");
    const prodTitle = page.locator("div.card-body>h5>b");

    await userEmail.fill('abad@gmail.com');
    await userpwd.fill('P@ssword1');
    await loginBtn.click();

    //here empty value is diaplyed as allTextContents() doesn't wait for element to load - So use dynamic wait loading
    // but this is not working
    await page.waitForLoadState('networkidle');
    
    // so adding a wait to load for the first product
    await prodTitle.first().waitFor();
    console.log("All: " + await prodTitle.allTextContents());
});

test('Dropdown, Radio btns', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log("Title: "+ await page.title());

    const chkbox = page.locator("input[type='checkbox']");
    const userRadioBtn = page.locator("input[type='radio'][value='user']~span");
    const AdminRadioBtn = page.locator("input[type='radio'][value='admin']~span");
    const drpdown = page.locator("select.form-control");
    const popupOk = page.locator("button#okayBtn");
    const docLink = page.locator("a[href*='documents-request']");


    //checkbox
    console.log("Checkbox checked :" + await chkbox.isChecked());
    if(!await chkbox.isChecked()) {
        await chkbox.click();
        console.log("Checkbox checked :" + await chkbox.isChecked());
        await expect(chkbox).toBeChecked();
    }

    //uncheck checkbox & assert
    if(await chkbox.isChecked()) {
        await chkbox.uncheck();
        console.log("Checkbox checked :" + await chkbox.isChecked());
        // Assert is true when the ischecked() is false
        expect(await chkbox.isChecked()).toBeFalsy();
    }

    // Radio Btn
    console.log("User Radio Btn checked :" + await userRadioBtn.isChecked());
    await userRadioBtn.click();
    console.log("Checkbox checked :" + await userRadioBtn.isChecked());
    // either we can use toBeChecked() ot isChecked() to be truthful
    expect(await userRadioBtn.isChecked()).toBeTruthy();
    // to click the popup button
    await popupOk.click();

    // to validate the Admin radio button is not checked
    expect(await AdminRadioBtn.isChecked()).toBeFalsy();
    
    // Dropdown - give the 'value' attribute value
    await drpdown.selectOption("consult");
    //Use inputValue() method to get the inputted value 
    console.log("Dropdown Value:" + await drpdown.inputValue());

    // to check the doclink is blinking - we can use class attribute & validate its value is blinkingTest
    await expect(docLink).toHaveAttribute("class", "blinkingText");

    await page.pause();
    
});

test('Child Pages & sub pages', async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log("Title: "+ await page.title());

    const docLink = page.locator("a[href*='documents-request']");

    // Promise.all waits until all the actions in the promise.all are fuilfiled.
    const [subPage] = await Promise.all([
        // Here await not reqired as both steps need to execute simaltaniously)
        context.waitForEvent('page'), // Listner - listnes for a new page
        docLink.click()          // Afer that click the link to open new ab
        ]);

    const emailLoc = await subPage.locator('p.im-para.red');
    const emailText = await emailLoc.textContent();
    const emailText1 = emailText.split('@')[1];
    const emailVal= emailText1.split(' with')[0];
    console.log("----->" +emailVal);

    //performing the actions in the old page, but in the screen subPage is only getting displayed
    await page.locator("input#username").click();
    await page.locator("input#username").fill(emailVal);
    
    //Difference between textContent() & inputValue() methods - 

    // Returns empty as it gets the text from the Origional/ Initial DOM values
    console.log("Username Value- textContent :" + await page.locator("input#username").textContent());

    // Returns the inputted value in the editable fields(text box/ dropdown, etc...)
    console.log("Username Value - inputValue:" + await page.locator("input#username").inputValue());

    await page.pause();
});












