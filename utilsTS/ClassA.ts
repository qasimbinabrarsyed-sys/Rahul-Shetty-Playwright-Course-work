import {tokenData,orderData} from '../utilsTS/types'
import { APIRequestContext } from "@playwright/test"

export class ClassA
{
    apicontext: APIRequestContext;
    tokenData: tokenData;
    constructor(apicontext:APIRequestContext,tokenData:tokenData)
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

    async getOrder(orderData:orderData)
    {
        let response: {token:string, orderID:string} = {token:"",orderID:""}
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
