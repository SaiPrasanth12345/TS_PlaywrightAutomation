import {clientPageAutomationPOTestData} from './testdataInterface';
let testdataval: clientPageAutomationPOTestData[] = require('./clientPageAutomationPOTestData.json');

for(let testvalue of testdataval) {
    console.log (testvalue.email);
    console.log (testvalue.copoun);
    console.log (testvalue.country);
}
