//const {test, expect} = require("@playwright/test")
import { test, expect } from '@playwright/test';
import { request } from 'node:http';

test("First PlayWright Test", async ({browser})=>
    {
        //Getting Page
        const context = await browser.newContext()
        const page = await context.newPage()
        
        //Going to URL
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

        //Getting title printed in the log
        console.log(await page.title())

        //Asserting Title with toHavetitle
        await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")

        //Logging in with incorrect creds
        await page.locator("#username").fill("Anyname")
        await page.locator("#password").fill("password")
        await page.locator("#signInBtn").click()

        //Verifying Error of incorrect creds
        console.log(await page.locator("div[style='display: block;']").textContent())
        await expect(page.locator("div[style='display: block;']")).toContainText("Incorrect")

        //Emptying old filled value and adding accurate
        await page.locator("#username").fill("")
        await page.locator("#password").fill("")
        await page.locator("#username").fill("rahulshettyacademy")
        await page.locator("#password").fill("Learning@830$3mK2")
        await page.locator("#signInBtn").click()

        page.route("**/*.{jpg,png,jpeg}", route => route.abort) // the **/* means that any url from the network's tab and the dot after 
        // that means having the file type (then we mention file type like css or jpg) then we say route.abort meaning it should be stopped 
        // this was from a very late lecture but the example was used in the first test
        
        page.on("request", request=> console.log(request.url())) // printing all requests in the Network. No need for await
        page.on("response", response=> console.log(response.url(), response.status()))

        //Verifying Login with an element on the page
        console.log(await page.locator("div.card-body>h4>a").nth(0).textContent())
        await expect(page.locator("div.card-body>h4>a").nth(0)).toContainText("iphone X")
        await page.pause()

        //Getting all titles on the console
        console.log(await page.locator("div.card-body>h4>a").allTextContents())
    }
)
