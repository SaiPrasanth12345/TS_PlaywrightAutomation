const {test, expect} = require('@playwright/test');
const excelUtils = require('exceljs');

test('Upload Download Excel Update Validation', async({page}) => {
    const changeObject = {changeVal: "Kivi", updateColumn: "color", updateVal: "Dark Blue"};

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    // Download file
    const downloadPromise = page.waitForEvent('download');  // wait for event - download to occur
    await page.pause();
    await page.getByRole('button', {name: 'Download'}).click();   // click download btn
    await downloadPromise;                                       // wait til download event is complete
    console.log("Filename Downladed: "+ (await downloadPromise).suggestedFilename());
    
    // File is downloaded in below path
    const path = "C:\\Users\\Lenovo\\Downloads\\download.xlsx";

    // print all values in excel path
    await excelFilePrintAllValues(path);

    // update the excel file - same function dynamicExcelUpdate added here
    await dynamicExcelUpdate(path, changeObject);

    //Upload File- update excel sheet to UI
    // await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles(path);  //upload the file at the given path

    //UI validation
    await UIValidation(page, changeObject);
})

async function UIValidation(page, changeObject) {
    //get the row which contains Kiwi
    const rowLocator = await page.getByRole('row').filter({hasText : changeObject.changeVal});
    //once you get the row, geet the color column value
    const colorValue = await rowLocator.locator("#cell-3-undefined div[data-tag='allowRowEvents']").textContent();
    console.log("Color value from UI: "+ colorValue);

    // Direct validation from Locator(rowLocator)
    await expect(rowLocator.locator("#cell-3-undefined div[data-tag='allowRowEvents']")).toContainText(changeObject.updateVal);
}

async function excelFilePrintAllValues(path) {
    const workbook = new excelUtils.Workbook();
    await workbook.xlsx.readFile(path);
    const worksheet = workbook.getWorksheet("Sheet1");
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNum) => {
            console.log(cell.value);
        });
    });
}

// --------- Updating above updateExcelField() Method to make it more dynamic ------------------
async function dynamicExcelUpdate(path, changeObject) {
  
    const workbook = new excelUtils.Workbook();
    await workbook.xlsx.readFile(path);
    const worksheet = workbook.getWorksheet("Sheet1");

    // get the output object containing row & column values
    let output = await readExcel(worksheet, changeObject);
    let cell = worksheet.getCell(output.rowNum, output.colNum);
    // Update the country value
    cell.value = changeObject.updateVal;                        //Italy

    // save the updated file
    await workbook.xlsx.writeFile(path);

    // Again read the file and validate the field is updated.
    await workbook.xlsx.readFile(path);
    const worksheet2 = workbook.getWorksheet("Sheet1");
    console.log("Cell Value:" + worksheet2.getCell(output.rowNum, output.colNum).value);
}

async function readExcel(worksheet, changeObject) {
    // create object to stor row & column values
    let output = { rowNum: -1, colNum: -1 };

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNum) => {
            // get the row for the value where Brumm is present
            if (cell.value === changeObject.changeVal) {  //Brumm
                output.rowNum = rowNumber;
            }
            // get the column for the value where Country is present
            if(cell.value === changeObject.updateColumn){       //Country
                output.colNum = colNum;
            }
            
        });
    });
    console.log("output:" + output.rowNum + " output colNum:" + output.colNum);

    return output;
}