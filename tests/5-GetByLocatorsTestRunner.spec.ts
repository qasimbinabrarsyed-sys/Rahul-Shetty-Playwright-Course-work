import { test, expect } from '@playwright/test';

test("Getby+TestRunner", async ({browser})=> 
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        await page.goto("https://rahulshettyacademy.com/angularpractice/")
        await page.getByLabel("Check me out if you Love IceCreams!").check()
        await page.getByLabel("Employed").check()
        await page.getByLabel("Gender").selectOption("Female")
        await page.getByPlaceholder("Password").fill("Password")
        await page.getByRole("button", {name:"Submit"}).click()
        await page.getByText("Success! The Form has been submitted successfully!.").isVisible()
        await page.getByRole("link", {name: "Shop"}).click()
        await page.locator("app-card").filter({hasText: "Nokia Edge"}).getByRole("button", {name:"Add "}).click()
    }
)

test("e2e with getby", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.getByPlaceholder("email@example.com").fill("qasimbinabrarsyed@gmail.com")
        await page.getByPlaceholder("enter your passsword").fill("Code!2345")
        await page.getByRole("button",{name:"Login"}).click()
        await page.locator("div.card-body>h5>b").first().waitFor()
        
        await page.locator("div.card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button",{name:"Add to Cart"}).click()
        await page.getByText("Product added to Cart").isVisible()
        await page.locator("li").getByRole("button", {name: "Cart"}).click()
        await page.locator("div.cart li").first().waitFor()
        //await page.locator("div.cartSection h3").isVisible() The line below does the same thing but makes 
        // it easier to locate the locator using tag and text
        await page.getByText("ZARA COAT 3").isVisible()
        
        await page.getByRole("button",{name: "Checkout"}).click()

        await page.getByRole("textbox").nth(0).fill("4200000000000042")
        await page.getByRole("textbox").nth(1).fill("123")
        await page.getByRole("textbox").nth(2).fill("Qasim")
        await page.getByRole("textbox").nth(3).fill("Coupon")
        await page.getByRole("textbox").nth(4).fill("qasimbinabrarsyed@gmail.com")

        
        //This pressSequentially slowly presses the text in so the opions can populate for you to select from
        await page.getByRole("textbox").nth(5).pressSequentially("pa",{delay: 150})
        await page.getByRole("button", {name: "Pakistan"}).click()
        
        await expect(page.getByRole("textbox").nth(4)).toHaveValue("qasimbinabrarsyed@gmail.com")
        await page.locator("a").filter({hasText: "Place Order"}).click()

        await expect(page.getByText("Thankyou for the order.")).toBeVisible()
        const onumber = await page.locator("label").nth(4).textContent()
        const a = onumber!.split(" | ")
        const b = a[1].split(" ")[0]
        await page.locator("li").getByRole("button", {name: "Orders"}).click()
        await page.locator("table.table tr.ng-star-inserted").first().waitFor()
        await expect(page.getByText("Your Orders")).toBeVisible()
        await page.locator("tr").filter({hasText: b}).getByRole("button", {name:"View"}).click()
        await page.getByText(b).waitFor()
        const bool = await page.getByText(b).isVisible()
        expect (bool).toBeTruthy()
    }
)

test("Calendar", async({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        const day = "10"
        const month = "5"
        const year = "2027"
        const list = [month, day,  year]

        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")
        await page.locator(".react-date-picker__inputGroup").click()
        await page.locator(".react-calendar__navigation__label__labelText").click()
        await page.locator(".react-calendar__navigation__label__labelText").click()
        await page.getByRole('button', { name: year}).click();
        await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click()
        await page.locator("//abbr[text()='"+day+"']").click()
        const value = page.locator("div.react-date-picker__inputGroup input")

        for (let i=1; i<list.length; i++)
        {
            let j = i-1;
            const expected = await value.nth(i).inputValue()
            expect(expected).toEqual(list[j])
        }
    }
)