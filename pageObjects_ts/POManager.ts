import { Expect, Page, expect } from "@playwright/test";

// const {LoginPage} = require('../pageObjects/LoginPage.js'); 
// check Login Page for more details 
import { LoginPage } from '../pageObjects_ts/LoginPage.ts';   // import above line in TS

//import All Pages here
import { DashboardPage } from '../pageObjects_ts/DashboardPage.ts';
import { MyCartPage } from '../pageObjects_ts/MyCartPage.ts';
import { PaymentShippingPage } from '../pageObjects_ts/PaymentShippingPage.ts';
import { OrderCompletionPage } from '../pageObjects_ts/OrderCompletionPage.ts';
import { MyOrdersPage } from '../pageObjects_ts/myOrdersPage.ts';
import { OrderSummaryPage } from '../pageObjects_ts/OrderSummaryPage.ts';

//export file - In Typescript , we use "export" keyword instead of -  module.exports = {LoginPage};
export class POManager {

    // Creating variables
    page: Page;
    expect: Expect;

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    myCartPage: MyCartPage;
    paymentShippingPage: PaymentShippingPage;
    orderCompletionPage: OrderCompletionPage;
    myOrdersPage: MyOrdersPage;
    orderSummaryPage: OrderSummaryPage;

    constructor(page: Page, expect: Expect) {
        this.page = page;
        this.expect = expect;

        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page, this.expect);
        this.myCartPage = new MyCartPage(this.page, this.expect);
        this.paymentShippingPage = new PaymentShippingPage(this.page, this.expect);
        this.orderCompletionPage = new OrderCompletionPage(this.page, this.expect);
        this.myOrdersPage = new MyOrdersPage(this.page, this.expect);
        this.orderSummaryPage = new OrderSummaryPage(this.page, this.expect);
    }

    getLoginPage(): LoginPage {
        return this.loginPage;
    }

    getDashboardPage(): DashboardPage {
        return this.dashboardPage;
    }

    getMyCartPagePage(): MyCartPage {
        return this.myCartPage;
    }

    getPaymentShippingPage() : PaymentShippingPage {
        return this.paymentShippingPage;
    }

    getOrderCompletionPage() : OrderCompletionPage {
        return this.orderCompletionPage;
    }

    getMyOrdersPage() : MyOrdersPage {
        return this.myOrdersPage;
    }

    getOrderSummaryPage() : OrderSummaryPage {
        return this.orderSummaryPage;
    }

}

// module.exports = {POManager};