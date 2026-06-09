import {test, expect} from'@playwright/test'

//test.describe.configure({mode: "parallel"}) this will run all the tests in this file parallel to eachother by assignment of workers to them
//test.describe.configure({mode: "serial"}) this will make sure that if even one test fails the rest are skipped
test("Show&Hide", async({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
        await expect(page.locator(".inputs.displayed-class")).toBeVisible()
        await page.locator('div.right-align legend').nth(2).scrollIntoViewIfNeeded();
        await page.locator(".inputs.displayed-class").screenshot({path: "ss1.png"}) 
        await page.locator("#hide-textbox").click()
        await page.screenshot({path: "ss2.png"}) 
        await expect(page.locator(".inputs.displayed-class")).toBeHidden()
    }
)

test.only("Screenshot Match", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        await page.goto("https://www.google.com/")
        await page.waitForLoadState()
        expect (await page.screenshot()).toMatchSnapshot("landing.png") // this will see if we have an image with this name and this same pixels 
        // if so we will see the test pass if not the system will fail the test and create an image to be compared if the same test is ran again
    }
)