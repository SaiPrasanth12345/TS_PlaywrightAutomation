//import All Pages here
const {LoginPage} = require('../pageObjects/LoginPage.js');
const {DashboardPage} = require('../pageObjects/DashboardPage.js');
const {MyCartPage} = require('../pageObjects/MyCartPage.js');
const {PaymentShippingPage} = require('../pageObjects/PaymentShippingPage.js');
const {OrderCompletionPage} = require('../pageObjects/OrderCompletionPage.js');
const {MyOrdersPage} = require('./myOrdersPage.js');
const {OrderSummaryPage} = require('../pageObjects/OrderSummaryPage.js');

class POManager{

    constructor(page, expect) {
        this.page = page;
        this.expect = expect;

        this.loginPage = new LoginPage(this.page);
        this.dashboardPage= new DashboardPage(this.page, this.expect);
        this.myCartPage = new MyCartPage(this.page, this.expect);
        this.paymentShippingPage = new PaymentShippingPage(this.page, this.expect);
        this.orderCompletionPage = new OrderCompletionPage(this.page, this.expect);
        this.myOrdersPage = new MyOrdersPage(this.page, this.expect);
        this.orderSummaryPage = new OrderSummaryPage(this.page, this.expect);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getMyCartPagePage(){
        return this.myCartPage;
    }

    getPaymentShippingPage(){
        return this.paymentShippingPage;
    }

    getOrderCompletionPage(){
        return this.orderCompletionPage;
    }

    getMyOrdersPage(){
        return this.myOrdersPage;
    }

    getOrderSummaryPage(){
        return this.orderSummaryPage;
    }

}

module.exports = {POManager};