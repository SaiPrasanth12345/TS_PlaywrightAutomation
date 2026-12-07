const {test, expect} = require('@playwright/test');

test('Hidden & Visible Element Validation', async({page}) => {

    const messageDisplayedText = page.locator("#displayed-text");
    const contactInfo =page.locator("#gf-BIG td h3>a");  // generic locator - returns 4 responses, so choose nth

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(messageDisplayedText).toBeVisible();
    
    // clicking on Hide button
    await page.locator("#hide-textbox").click();
    console.log("Element Hidden: "+ await messageDisplayedText.isHidden());
    console.log("Element Visible: "+ await messageDisplayedText.isVisible());
    await expect(messageDisplayedText).toBeHidden();

    //If the element is located below in page & is not visible on the screen,
    // Then, isVisible = true, isHidden = false,
    console.log("Conatct Info Hidden: "+ await contactInfo.nth(2).isHidden());
    console.log("Conatct Info Element Visible: "+ await contactInfo.nth(2).isVisible());
    await expect(contactInfo.nth(2)).toBeVisible();

});

test('Simple Alert popup Handling', async({page}) => {
    const timerAlertBtn = page.locator("#timerAlertButton");
    const simpleAlertbtn = page.locator("#alertButton");
    const confirmAlertbtn = page.locator("#confirmButton");
    const confirmResult = page.locator("#confirmResult");
    
    await page.goto("https://demoqa.com/alerts");
    
    // Get message of dialog & click OK
    // Using page.once('dialog') here, as there are multiple popus & will affect next popup
    page.on('dialog', async dialog  => {
        console.log("Alert Messae: "+ dialog.message());
        await dialog.accept();
    });
    await simpleAlertbtn.click();
    await simpleAlertbtn.click();

    // Get message of dialog willl open after 5 seconds & click OK
    // Dont know how to wait for this pospup to appear, currently, it is not waiting forthe popup to load
    await timerAlertBtn.click();

    // Auto accepts, as we have used page.on(dialog) method
    await confirmAlertbtn.click();
    console.log("Clicked OK Button message:" + await confirmResult.textContent());
    await expect(confirmResult).toHaveText("You selected Ok");
});


test('Alert popup Handling- Once Dialog - With OK, Cancel & adding text', async({page}) => {
    const cancelTab =page.locator("a[href='#CancelTab']");
    const cancelTabBtn = page.locator("#CancelTab button");
    const textboxtab = page.locator("a[href='#Textbox']");
    const textboxbtn = page.locator("#Textbox button");

    // Alert click OK button
    await page.goto("https://demo.automationtesting.in/Alerts.html");
    // Using page.once('dialog') here, as there are multiple popus & will affect next popup
    page.once('dialog', async dialog => {
        console.log("Alert Messae: "+ dialog.message());
        await dialog.accept();
    });

    await cancelTab.click();
    await cancelTabBtn.click();
    console.log("Accepted Dialog Message validation: "+ await page.locator("#demo").textContent());
    await expect(page.locator("#demo")).toHaveText('You pressed Ok');

    // Alert click Cancel button
    await page.goto("https://demo.automationtesting.in/Alerts.html");
    // Using page.once('dialog') here, as there are multiple popus & will affect next popup
    page.once('dialog', async dialog => {
        console.log("Alert Messae: "+ dialog.message());
        await dialog.dismiss();
    });

    await cancelTab.click();
    await cancelTabBtn.click();
    console.log("Dismissed Dialog Message validation: "+ await page.locator("#demo").textContent());
    await expect(page.locator("#demo")).toHaveText('You Pressed Cancel');

    // Alert Send Text into Alert Box
    await page.goto("https://demo.automationtesting.in/Alerts.html");
    // Using page.on('dialog') here, as this is the last popup & will not affect the other popups
    const pmptMsg = "Autum";
    page.on('dialog', async dialog => {
        console.log("Alert Messae: "+ dialog.message());
        await dialog.accept(pmptMsg);
    });

    await textboxtab.click();
    await textboxbtn.click();
    console.log("Prompt Textbox Dialog validation: "+ await page.locator("#demo1").textContent());
    await expect(page.locator("#demo1")).toContainText(pmptMsg);
});

test('Frames Handling', async({page}) => {
    await page.goto("https://demo.automationtesting.in/Frames.html");

    await page.getByRole('link', {name:'Single Iframe '}).click();
    // page.frames() - Gets all the frames currently attached to the page
    const allFrames = await page.frames();
    console.log("Frames Count: "+ allFrames.length);

    // Navigating into Frame
    const internalFrame = await page.frameLocator('#singleframe');
    console.log("Inside Frame:" + await internalFrame.locator('body div.container>h5').textContent());
    await internalFrame.locator('body div.container input').fill("Internal Frame");
    console.log("Input Value : "+await internalFrame.locator('body div.container input').inputValue());

    await page.getByRole('link', {name:'Iframe with in an Iframe'}).click();

    // Navigating into Nested Frame Tab
    const internalFrame2 = await page.frameLocator("iframe[src='MultipleFrames.html']");
    console.log("Inside Frame: " + await internalFrame2.locator('div.iframe-container h5').textContent());

    //Getting Error in childFrames() method
    //const childFrames = await internalFrame2.childFrames();
    //console.log("Inside Nested Frame - All Frames: "+  childFrames.length);
 
    // Navigating into Nested frame - present inside internal frame2
    const nestedFrame =  await internalFrame2.frameLocator("iframe[src='SingleFrame.html']");
    console.log("Inside Nested Frame: " + await nestedFrame.locator('body div.container>h5').textContent());
    await nestedFrame.locator('body div.container input').fill("Nested Frame");
    console.log("Input Value : "+await nestedFrame.locator('body div.container input').inputValue());

});

test ('Capture Screenshot', async({page}) => {
    const messageDisplayedText = page.locator("#displayed-text");
    const contactInfo =page.locator("#gf-BIG td h3>a");  // generic locator - returns 4 responses, so choose nth

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(messageDisplayedText).toBeVisible();
    
    // clicking on Hide button
    await page.locator("#hide-textbox").click();

    // Take Full Page screenshot
    await page.screenshot({path: 'pagescreenshot.png'});

    // Take Only Locator screenshot
     // clicking on Hide button
    await page.locator("#show-textbox").click();
    await messageDisplayedText.screenshot({path: 'Locatorscreenshot.png'});

    await page.screenshot({fullPage: true, path: 'fullPagesceenshot.png'});
});

test.only('Visual testing', async({page}) => {
    const messageDisplayedText = page.locator("#displayed-text");
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(messageDisplayedText).toBeVisible();

    // Visual testing Pass scenario - As the origional screenshot has hidden textbox 
    // & now we are hiding the text box, there will be no error while comparing 
    // screenshots. 
    await page.locator("#hide-textbox").click();
    expect(await page.
        screenshot({fullPage: true})).toMatchSnapshot('fullPagesceenshot.png');

    // Visual testing Fail scenario- As the origional screenshot has hidden textbox 
    // & now we are showing the text box, there will be error while comparing 
    // screenshots. 
    await page.locator("#show-textbox").click();
    expect(await page.
        screenshot({fullPage: true})).toMatchSnapshot('fullPagesceenshot.png');
});

