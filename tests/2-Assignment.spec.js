//const {test, expect} = require("@playwright/test")
import { test, expect } from '@playwright/test';

test("@Web Assignment", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("#userEmail").fill("qasimbinabrarsyed@gmail.com")
        await page.locator("#userPassword").fill("Code!2345")
        await page.locator("#login").click()
        console.log(await page.locator("div.card-body>h5>b").nth(0).textContent())
        await expect(page.locator("div.card-body>h5>b").nth(0)).toContainText("ADIDAS ORIGINAL")
    }
)

test("@Web Assignments Printed", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("#userEmail").fill("qasimbinabrarsyed@gmail.com")
        await page.locator("#userPassword").fill("Code!2345")
        await page.locator("#login").click()
        // To wait for network's tabs to load
        // await page.waitForLoadState('networkidle')
        // To wait for specific locator to load. We're doing this because the allTextContents starts working as soon as 
        // the page loads and doesn't wait for all elemets to load
        await page.locator("div.card-body>h5>b").last().waitFor()
        console.log(await page.locator("div.card-body>h5>b").allTextContents())
    }
)