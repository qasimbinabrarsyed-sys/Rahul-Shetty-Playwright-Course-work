import {test, expect} from'@playwright/test'

test("Show&Hide", async({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
        // await page.goto("https://www.imdb.com/")
        // await page.goBack()
        // await page.goForward()
        // await page.goBack()
        // await page.pause()
        await expect(page.locator(".inputs.displayed-class")).toBeVisible()
        await page.locator("#hide-textbox").click()
        await expect(page.locator(".inputs.displayed-class")).toBeHidden()

        page.on("dialog", dialog => dialog.accept()) // This will accept any java dialog that pops up and we don't need to put
        //await here because it will only work when we are faced with a java dialog 
        await page.locator("#confirmbtn").click() //even though this is after the page.on this will still be clicked first
        await page.locator("#mousehover").hover() 

        const fpage = page.frameLocator("#courses-iframe")
        await fpage.locator("li a[href*='lifetime-access']:visible").click() //point to be noted is that we had two of these 
        // same locators on the page and only one was visible which is why we used to :visible here
        const text = await fpage.locator("h2[style$='padding-bottom: 25px;']").textContent()
        let textb = text!.split(" ")[1].split(" ")[0] //so we cut after the first space and cut behind the second space
        console.log(textb)
    }
)