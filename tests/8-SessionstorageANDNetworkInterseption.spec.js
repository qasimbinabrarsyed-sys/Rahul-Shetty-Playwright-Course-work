//const {test, expect} = require("@playwright/test")
import { test, expect } from '@playwright/test';
let webContext;

test.beforeAll(async({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("#userEmail").fill("qasimbinabrarsyed@gmail.com")
        await page.locator("#userPassword").fill("Code!2345")
        await page.locator("#login").click()
        await page.locator("div.card-body>h5>b").first().waitFor()
        // await page.waitForLoadState("networkidle") this can also be used for waiting
        await context.storageState({path: 'storage.json'}) // we are saving all the cookies and browser details required for login in a file 
        // called storage.json. This file will be created once the test run if it doesn't exist already 
        webContext = await browser.newContext({storageState: 'storage.json'})   // since this is a universal variable this can be used in every 
        // test that requires a login and this too without having to login
    }
)

test("e2e", async ()=>
    {
        const page = await webContext.newPage() // This is being used in the main test here. Similarly it can be used in multiple tests and 
        // no need to login everytime    
        await page.goto("https://rahulshettyacademy.com/client/")
        const count = await page.locator("div.card-body>h5>b").count()
        for (let i=0; i<count ; i++)
        {
            if(await page.locator("div.card-body").nth(i).locator("b").textContent() === "ZARA COAT 3")
            {
                /*we are finding a locator within a the limitation of a locator hence the double locators here
                await page.locator("div.card-body>h5>b").locator("button.btn.w-10.rounded i").click()*/

                //And this is the same as above just using the text in the button to locate it rather than the css
                await page.locator("div.card-body").nth(i).locator("text= Add To Cart").click()
                await page.locator("button.btn.w-10.rounded i").nth(i).isVisible()
                break;
            }
        }
        
        await page.locator("button[routerlink*='/dashboard/cart']").click()
        await page.locator("div.cart li").first().waitFor()
        //await page.locator("div.cartSection h3").isVisible() The line below does the same thing but makes 
        // it easier to locate the locator using tag and text
        await page.locator("h3:has-text('ZARA COAT 3')").isVisible
        
        await page.locator("button[type='button']").last().click()
        await page.locator("input[type='text']").nth(0).fill("4200000000000024")
        await page.locator("input[type='text']").nth(1).fill("123")
        await page.locator("input[type='text']").nth(2).fill("Qasim")
        await page.locator("input[type='text']").nth(3).fill("Coupon")
        await page.locator("input[type='text']").nth(4).fill("qasimbinabrarsyed@gmail.com")

        //This pressSequentially slowly presses the text in so the opions can populate for you to select from
        await page.locator("[placeholder*='Country']").pressSequentially("pa",{delay: 150})
        await page.locator("button:has-text(' Pakistan')").click()
        await expect(page.locator("div.mt-5 label[type='text']")).toHaveText("qasimbinabrarsyed@gmail.com")
        await page.locator(".btnn").click()

        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")

        const onumber = await page.locator("td.em-spacer-1 label.ng-star-inserted").textContent()
        const a = onumber.split(" | ")
        const b = a[1].split(" ")[0]
        console.log(b)
        await page.locator("[routerlink*='/dashboard']").nth(2).click()

        await page.locator("table.table tr.ng-star-inserted").first().waitFor()
        const rows = await page.locator("table.table tr.ng-star-inserted").count()
        for (let j=0;j<rows;j++)
        {
            if(await page.locator("table.table tr.ng-star-inserted th[scope='row']").nth(j).textContent() === b)
            {
                await page.locator("table.table tr.ng-star-inserted").locator("button:has-text('View')").nth(j).click()
                break;
            }
        }
        const bool = (await page.locator(".email-title").textContent())?.includes(" order summary ")
        expect(bool).toBeTruthy()
    }
)