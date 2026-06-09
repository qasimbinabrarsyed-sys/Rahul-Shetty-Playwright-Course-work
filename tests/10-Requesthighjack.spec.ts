import {test, expect, request} from "@playwright/test"
import {ClassA} from '../Utils/ClassA'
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
        await page.locator("[routerlink*='/dashboard']").nth(2).click()
        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",// the star means whatever after = sign
            route => route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})
        )// we tried to get the second url inplace of the first url but since the web app was developed well we got the error
        await page.locator("button:has-text('View')").nth(0).click()
        await expect(page.locator("p").nth(1)).toHaveText("You are not authorize to view this order")
    }
)
