import {test, expect, request} from "@playwright/test"
import {ClassA} from '../UtilsTS/ClassA'
import {tokenData,orderData} from '../utilsTS/types'

let response:{token:string , orderID:string}= {token:"",orderID:""};
let tokenData = {userEmail: "qasimbinabrarsyed@gmail.com", userPassword: "Code!2345"}
let orderData = {orders:[{country: "Pakistan",productOrderedId: "6960eac0c941646b7a8b3e68"}]}
test.beforeAll(async ()=>
    {
        const apicontext = await request.newContext() //the main difference is the request being used here
        const apiTesting = new ClassA(apicontext, tokenData)
        response = await apiTesting.getOrder(orderData)
        console.log(response)

        /*
        1- first we imported request from playwright
        2- we used request to make a new context called apicontext
        3- we created a class called ClassA, that had one constructor and two functions called getToken and getOrder
        4- the getToken function was made to set the username and password of a website and get the token from that login. This required 2 things
        the apicontext that we made in step 2 and the username and password data that would be sent in the API
        5- the apicontext and the data set we made are sent as a parameter in the gettoken class's constructor. Within the constructor we set 
        these two values as this.apicontext and this.tokenData so that they could be used in the class file
        6- now within the getToken function we provide the this.tokenData after hitting the API url using the this.apicontext and the result we save 
        in a const loginResponse
        7- we use loginResponse.json and save the result in another const called const loginResponseToken.
        8- then we extract the token from the whole response in a const token
        9- then we return this token as the result of the function getToken
        10- Now on the test we were supposed to select a country and an order id which was to be used to move forward.
        11- we add this information in another variable called orderData on the test file
        12- now in the class file we pass this orderData as a parameter to the getOrder function
        13- now in this function again we hit the url again with a post with the data being filled with the orderData constant
        14- But in the getOrder funtion we also give headers
        15- The return value we need here are the token we got from the this.getToken() and the orderID we were supposed to get as a result of the 
        getOrder function
        16- so in the start of the getOrder function we create an object called response and leave it empty {}
        17- we set the token from this.getToken as response.token and we set the orderID gotten from the getOrder as response.orderID and we send these
        back in return
        18- Now when the user runs the test the system automatically goes to the url signs in, sets the order and matches the orderid with the order id 
        on the screen and test ends accurately
        */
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
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("div.card-body>h5>b").first().waitFor()
        await page.locator("[routerlink*='/dashboard']").nth(2).click()

        await page.locator("table.table tr.ng-star-inserted").first().waitFor()
        const rows = await page.locator("table.table tr.ng-star-inserted").count()
        for (let j=0;j<rows;j++)
        {
            if(await page.locator("table.table tr.ng-star-inserted th[scope='row']").nth(j).textContent() === response.orderID)
            {
                await page.locator("table.table tr.ng-star-inserted").locator("button:has-text('View')").nth(j).click()
                break;
            }
        }
        const bool = (await page.locator(".email-title").textContent())?.includes(" order summary ")
        expect(bool).toBeTruthy()
    }
)

// let token;
// let orderID;
// const loginResponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
        //     {
        //         data:tokenData
        //     }
        // ) // this is you hitting the url with the payload and getting the response in logicResponse
        // expect(loginResponse.ok()).toBeTruthy()
        // const response = await loginResponse.json() // this getting the loginResponse's fullbody in a variable
        // token = response.token // from the response body this is the extraction of the token

    //     const orderResponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    //         {
    //             data:orderData,
    //             headers:
    //             {
    //                 'Authorization': token,
    //                 'Content-Type': 'application/json'
    //             }
    //         }
    //     )
    //     const orderResultResponse = await orderResponse.json()
    //     orderID = orderResultResponse.orders[0]