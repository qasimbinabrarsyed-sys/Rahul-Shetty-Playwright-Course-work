export class ClassA
{
    constructor(apicontext,tokenData)
    { 
        this.apicontext = apicontext
        this.tokenData = tokenData
    } 
    async getToken()
    {
        const loginResponse = await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
                    {
                        data:this.tokenData
                    }
                ) 
                const loginResponseToken = await loginResponse.json() 
                console.log(loginResponse)
                const token = loginResponseToken.token
                return token
    }

    async getOrder(orderData)
    {
        let response = {}
        response.token = await this.getToken()
        const orderResponse = await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data:orderData,
                headers:
                {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                }
            }
        )
        const orderResultResponse = await orderResponse.json()
        response.orderID = orderResultResponse.orders[0]
        
        return response
    }
}
