class APIutils {

    constructor(apiContext, loginPayload) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }


    async generateToken() {
        const loginRes = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload,

                // only predifined & valid HTTP header only taking
                headers: {
                    'content-type': 'application/json'
                }
            });

        // response.json() - returs the json response
        const loginJsonres = await loginRes.json();
        // we can get to the token Path
        const token = loginJsonres.token;

        console.log("Token: " + token);
        console.log("userId: " + loginJsonres.userId);
        console.log("message: " + loginJsonres.message);
        return token;
    }

    async createOrder(orderPayload) {
        let response = {};
        response.token = await this.generateToken();

        // Order Product through API
        console.log('---------Performing Create Order through API--------');

        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayload,
            headers: {
                'authorization': response.token,
                'content-type': 'application/json'
            }
        });

        const orderResponseJson = await orderResponse.json();
        const orders = await orderResponseJson.orders;
        const totalOrderCount = Number(orders.length);
        console.log("Total Orders Count : " + totalOrderCount);

        for (let i = 0; i < totalOrderCount; i++) {
            if (i == 0) {
                response.orderId = orders[i];
            }
        }

        // response.productOrderId is an array here
        response.productOrderId = await orderResponseJson.productOrderId;
        response.orderMessage = await orderResponseJson.message;

        console.log("Order Id: " + response.orderId);
        console.log("product Order Count: " + orderResponseJson.productOrderId.length);
        console.log("product Order Id: " + response.productOrderId[0]);
        console.log("message: " + response.orderMessage);
        return response;
    }

}

module.exports = {APIutils};