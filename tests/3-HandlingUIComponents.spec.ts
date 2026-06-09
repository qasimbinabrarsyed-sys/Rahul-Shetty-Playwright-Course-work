//const {test, expect} = require("@playwright/test")
import { test, expect } from '@playwright/test';

test("Handling UI Components", async({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        //radiobutton check
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
        console.log(await page.locator(".radiotextsty").nth(1).textContent())
        await page.locator("span.checkmark").nth(1).click()
        await page.locator("button#okayBtn").click()
        await expect (page.locator("span.checkmark").nth(1)).toBeChecked()

        //static dropdown
        await page.locator('select.form-control').selectOption('consult')
        await expect(page.locator('select.form-control')).toHaveValue("consult")
        console.log(await page.locator('select.form-control').inputValue())

        //checkbox
        await page.locator("#terms").click()
        await expect(page.locator("#terms")).toBeChecked() //this has the same function
        // expect (await page.locator("#terms").isChecked()).toBeTruly()
        console.log(await page.locator("#terms").isChecked())
        await page.locator("#terms").uncheck()
        expect (await page.locator("#terms").isChecked()).toBeFalsy()

        //blinking text
        await expect(page.locator("a[href*='documents-request']")).toHaveAttribute("class","blinkingText")
    }
)

test("Change Page", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
        const link = page.locator("a[href*='documents-request']")
        const [newpage] = await Promise.all
        (
            [
                context.waitForEvent('page'),
                link.click()                
            ]
        )
        const text= await newpage.locator(".red").textContent()
        const splittext= text!.split("@")
        const domain = splittext[1].split(" ")[0]
        console.log(domain)
        await page.locator("#username").fill(domain)
    }
)