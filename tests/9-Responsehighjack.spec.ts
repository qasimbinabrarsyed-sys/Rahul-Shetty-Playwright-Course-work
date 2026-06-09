import {test, expect, request} from "@playwright/test"
import {ClassA} from '../UtilsTS/ClassA'
import {response} from '../utilsTS/types'

let response = {token:"", orderID:""};
let tokenData = {userEmail: "qasimbinabrarsyed@gmail.com", userPassword: "Code!2345"}
let orderData = {orders:[{country: "Pakistan",productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let falseResponse = JSON.stringify({data:[],message:"No Orders"})
test.beforeAll(async ()=>
    {
        const apicontext = await request.newContext()
        const apiTesting = new ClassA(apicontext, tokenData)
        response = await apiTesting.getOrder(orderData)
        console.log(response)
    }
)

test("e2e", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.addInitScript(value => 
            {
                window.localStorage.setItem("token",value)
            }, response.token)
        await page.goto("https://rahulshettyacademy.com/client/")
        await page.locator("div.card-body>h5>b").first().waitFor()
        
        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6987385cdc40b48f12c4a237", async route=>
            {
                let body = falseResponse
                const response = await page.request.fetch(route.request())
                route.fulfill(
                    {
                        response,
                        body
                    }
                ) // here we are sending the request and getting the response and sending a fake response. This is useful because the account 
                // being used has orders but using the fake response we check state of how having no orders would be without having to delete anything
            }
        )
        await page.locator("[routerlink*='/dashboard']").nth(2).click()
        await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6987385cdc40b48f12c4a237")
    }
)
