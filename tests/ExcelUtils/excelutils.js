const excelUtils = require('exceljs');

async function excelFilePrintAllValues() {
    const workbook = new excelUtils.Workbook();
    await workbook.xlsx.readFile("C:\\Users\\Lenovo\\Downloads\\file_example.xlsx");
    const worksheet = workbook.getWorksheet("Sheet1");
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNum) => {
            console.log(cell.value);
        });
    });
}

// To find for a certain value in the excel sheet & updae the value in excel
async function updateExcelField() {
    // create object to stor row & column values
    let output = { rowNum: -1, colNum: -1 };

    const workbook = new excelUtils.Workbook();
    await workbook.xlsx.readFile("C:\\Users\\Lenovo\\Downloads\\file_example.xlsx");
    const worksheet = workbook.getWorksheet("Sheet1");
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNum) => {
            if (cell.value === "Brumm") {
                output.rowNum = rowNumber;
                output.colNum = colNum;
                console.log("output:" + output.rowNum + " output colNum:" + output.colNum);
            }
        });
    });

    let cell = worksheet.getCell(output.rowNum, output.colNum);
    cell.value = "Hilary";

    // save the updated file
    await workbook.xlsx.writeFile("C:\\Users\\Lenovo\\Downloads\\file_example.xlsx");

    console.log("Cell Value:" + cell.value);
}

// calling above function
//updateExcelField();
//excelFilePrintAllValues();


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

let path = "C:\\Users\\Lenovo\\Downloads\\file_example.xlsx";
dynamicExcelUpdate(path, {changeVal: "Brumm", updateColumn: "Country", updateVal: "Italy"});





