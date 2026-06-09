//const {test, expect} = require("@playwright/test")
import { test, expect } from '@playwright/test';

// This is a test case that checks the entire shopping website workflow
test("@Web e2e", async ({browser})=>
    {
        // Create a new browser session (like opening a fresh incognito window)
        const context = await browser.newContext()
        // Create a new page/tab in that browser session
        const page = await context.newPage()
        // Go to the login page of the website
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        
        // Fill in the email address in the email input box
        await page.locator("#userEmail").fill("qasimbinabrarsyed@gmail.com")
        // Fill in the password in the password input box
        await page.locator("#userPassword").fill("Code!2345")
        // Click the login button to sign in
        await page.locator("#login").click()
        
        // Wait for the products to appear on the page after login (wait for first product name)
        await page.locator("div.card-body>h5>b").first().waitFor()
        // Count how many products are shown on the page
        const count = await page.locator("div.card-body>h5>b").count()
        // Loop through each product on the page to find the one we want
        for (let i=0; i<count ; i++)
        {
            // Check if this product's name is "ZARA COAT 3"
            if(await page.locator("div.card-body").nth(i).locator("b").textContent() === "ZARA COAT 3")
            {
                /*we are finding a locator within a the limitation of a locator hence the double locators here
                await page.locator("div.card-body>h5>b").locator("button.btn.w-10.rounded i").click()*/

                //And this is the same as above just using the text in the button to locate it rather than the css
                // Click the "Add To Cart" button for this product
                await page.locator("div.card-body").nth(i).locator("text= Add To Cart").click()
                await page.locator("button.btn.w-10.rounded i").nth(i).isVisible()
                // Exit the loop since we found and clicked the product we need
                break;
            }
        }
        
        // Click the cart button to go to the shopping cart page
        await page.locator("button[routerlink*='/dashboard/cart']").click()
        // Wait for the cart items to appear on the page
        await page.locator("div.cart li").first().waitFor()
        // Check that the product "ZARA COAT 3" is visible in the cart
        //await page.locator("div.cartSection h3").isVisible() The line below does the same thing but makes 
        // it easier to locate the locator using tag and text
        await page.locator("h3:has-text('ZARA COAT 3')").isVisible
        
        // Click the "Checkout" button to proceed to payment
        await page.locator("button[type='button']").last().click()
        // Fill in the credit card number field
        await page.locator("input[type='text']").nth(0).fill("4200000000000024")
        // Fill in the expiration month (CVV field in this case shows it might be arranged differently)
        await page.locator("input[type='text']").nth(1).fill("123")
        // Fill in the name on the card
        await page.locator("input[type='text']").nth(2).fill("Qasim")
        // Fill in the card holder name or additional field
        await page.locator("input[type='text']").nth(3).fill("Coupon")
        // Fill in the email address for the order
        await page.locator("input[type='text']").nth(4).fill("qasimbinabrarsyed@gmail.com")

        //This pressSequentially slowly presses the text in so the opions can populate for you to select from
        // Slowly type "pa" in the country field so the dropdown shows matching countries
        await page.locator("[placeholder*='Country']").pressSequentially("pa",{delay: 150})
        // Click on "Pakistan" from the dropdown list
        await page.locator("button:has-text(' Pakistan')").click()
        // Verify that the email shown on the page matches what we entered
        await expect(page.locator("div.mt-5 label[type='text']")).toHaveText("qasimbinabrarsyed@gmail.com")
        // Click the "Place Order" button to complete the purchase
        await page.locator(".btnn").click()

        // Check that the success message "Thankyou for the order." appears on the page
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")

        // Get the order number from the success page
        const onumber = await page.locator("td.em-spacer-1 label.ng-star-inserted").textContent()
        // Split the text by " | " to separate the order details
        const a = onumber.split(" | ")
        // Get the order number from the first part of the split
        const b = a[1].split(" ")[0]
        // Print the order number to the console for verification
        console.log(b)
        // Click the Orders link to go to the orders page
        await page.locator("[routerlink*='/dashboard']").nth(2).click()

        // Wait for the orders table to appear on the page
        await page.locator("table.table tr.ng-star-inserted").first().waitFor()
        // Count how many orders are shown in the table
        const rows = await page.locator("table.table tr.ng-star-inserted").count()
        // Loop through each row in the orders table to find our order
        for (let j=0;j<rows;j++)
        {
            // Check if the order number in this row matches the one we just placed
            if(await page.locator("table.table tr.ng-star-inserted th[scope='row']").nth(j).textContent() === b)
            {
                // Click the "View" button for this order to see the details
                await page.locator("table.table tr.ng-star-inserted").locator("button:has-text('View')").nth(j).click()
                // Exit the loop since we found our order
                break;
            }
        }
        // Get the text from the order summary section
        const bool = (await page.locator(".email-title").textContent())?.includes(" order summary ")
        // Check that the page contains the text "order summary" to confirm we can see the full order details
        expect(bool).toBeTruthy()
    }
)