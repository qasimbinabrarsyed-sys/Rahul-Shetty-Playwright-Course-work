import { test, expect } from '@playwright/test';



test("Assignment", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        //Part 1: Log in to the application
        await page.goto("https://eventhub.rahulshettyacademy.com")
        await page.locator("#email").fill("qasimbinabrarsyed@gmail.com")
        await page.locator("#password").fill("Code!2345")
        await page.locator("#login-btn").click()
        await expect(page.locator('#nav-events')).toBeVisible()
        console.log("Part 1 Done")

        //Part 2: Book an event
        await page.locator("#nav-events").click()
        const eventCardsbutton = await page.locator('[data-testid="event-card"]').first().locator('[data-testid="book-now-btn"]')
        await eventCardsbutton.click()
        await page.waitForLoadState("networkidle")
        await page.getByLabel("Full Name").fill("Qasim")
        await page.locator("#customer-email").fill("qasimbinabrarsyed@gmail.com")
        await page.getByPlaceholder("+91 98765 43210").fill("03001234567")
        await page.locator(".confirm-booking-btn").click()
        console.log("Part 2 Done")

        //Part 3: View booking details
        await page.getByRole("button", { name: "View My Bookings" }).click()
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
        await page.locator('#booking-card').first().locator('.inline-flex').nth(1).click()
        await expect(page.getByText("Booking Information")).toBeVisible()
        console.log("Part 3 Done")

        //Part 4: Retrieve booking reference and event title
        let referenceNumber = await page.locator(".text-gray-900.font-mono").textContent()
        console.log(`Reference Number: ${referenceNumber}`)
        let title = await page.locator("h1.text-2xl").textContent()
        console.log(`Event Title: ${title}`)
        await expect(referenceNumber[0]).toStrictEqual(title[0])
        console.log("Part 4 Done")

        //Part 5: Check refund eligibility
        await page.getByRole("button", { name: "Check Refund Eligibility" }).click()

        // Assert: spinner element (#refund-spinner) is immediately visible
        const refundSpinner = page.locator("#refund-spinner")
        await expect(refundSpinner).toBeVisible()

        // Assert: spinner is no longer visible within 6 seconds
        await expect(refundSpinner).not.toBeVisible({ timeout: 6000 })
        console.log("Part 5 Done")

        //Part 6: View booking details again
        await page.getByRole("button", { name: "View My Bookings" }).click()
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
        await page.locator('#booking-card').first().locator('.inline-flex').nth(1).click()
        await expect(page.getByText("Booking Information")).toBeVisible()
        console.log("Part 6 Done")

        //Part 7: Verify booking reference and event title again
        let referenceNumber2 = await page.locator(".text-gray-900.font-mono").textContent()
        console.log(`Reference Number: ${referenceNumber2}`)
        let title2 = await page.locator("h1.text-2xl").textContent()
        console.log(`Event Title: ${title2}`)
        await expect(referenceNumber2[0]).toStrictEqual(title2[0])
        console.log("Part 7 Done")

        //Part 8: Check refund eligibility again
        await page.getByRole("button", { name: "Check Refund Eligibility" }).click()

        // Assert: spinner element (#refund-spinner) is immediately visible
        const refundSpinner2 = page.locator("#refund-spinner")
        await expect(refundSpinner2).toBeVisible()

        // Assert: spinner is no longer visible within 6 seconds
        await expect(refundSpinner2).not.toBeVisible({ timeout: 6000 })
        console.log("Part 8 Done")    }
)

test.only("Assignment-B", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        //Part 1: Log in to the application
        await page.goto("https://eventhub.rahulshettyacademy.com")
        await page.locator("#email").fill("qasimbinabrarsyed@gmail.com")
        await page.locator("#password").fill("Code!2345")
        await page.locator("#login-btn").click()
        await expect(page.locator('#nav-events')).toBeVisible()
        console.log("Part 1 Done")

        //Part 2: Book an event
        await page.locator("#nav-events").click()
        const eventCardsbutton = await page.locator('[data-testid="event-card"]').first().locator('[data-testid="book-now-btn"]')
        await eventCardsbutton.click()
        await page.waitForLoadState("networkidle")
        await page.locator("[type='button']").nth(1).dblclick()
        await page.getByLabel("Full Name").fill("Qasim")
        await page.locator("#customer-email").fill("qasimbinabrarsyed@gmail.com")
        await page.getByPlaceholder("+91 98765 43210").fill("03001234567")
        await page.locator(".confirm-booking-btn").click()
        console.log("Part 2 Done")

        //Part 3: View booking details
        await page.getByRole("button", { name: "View My Bookings" }).click()
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
        await page.locator('#booking-card').first().locator('.inline-flex').nth(1).click()
        await expect(page.getByText("Booking Information")).toBeVisible()
        console.log("Part 3 Done")

        //Part 4: Retrieve booking reference and event title
        let referenceNumber = await page.locator(".text-gray-900.font-mono").textContent()
        console.log(`Reference Number: ${referenceNumber}`)
        let title = await page.locator("h1.text-2xl").textContent()
        console.log(`Event Title: ${title}`)
        await expect(referenceNumber[0]).toStrictEqual(title[0])
        console.log("Part 4 Done")

        //Part 5: Check refund eligibility
        await page.getByRole("button", { name: "Check Refund Eligibility" }).click()

        // Assert: spinner element (#refund-spinner) is immediately visible
        const refundSpinner = page.locator("#refund-spinner")
        await expect(refundSpinner).toBeVisible()

        // Assert: spinner is no longer visible within 6 seconds
        await expect(refundSpinner).not.toBeVisible({ timeout: 6000 })
        console.log("Part 5 Done")

        //Part 6: View booking details again
        await page.getByRole("button", { name: "View My Bookings" }).click()
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
        await page.locator('#booking-card').first().locator('.inline-flex').nth(1).click()
        await expect(page.getByText("Booking Information")).toBeVisible()
        console.log("Part 6 Done")

        //Part 7: Verify booking reference and event title again
        let referenceNumber2 = await page.locator(".text-gray-900.font-mono").textContent()
        console.log(`Reference Number: ${referenceNumber2}`)
        let title2 = await page.locator("h1.text-2xl").textContent()
        console.log(`Event Title: ${title2}`)
        await expect(referenceNumber2[0]).toStrictEqual(title2[0])
        console.log("Part 7 Done")

        //Part 8: Check refund eligibility again
        await page.getByRole("button", { name: "Check Refund Eligibility" }).click()

        // Assert: spinner element (#refund-spinner) is immediately visible
        const refundSpinner2 = page.locator("#refund-spinner")
        await expect(refundSpinner2).toBeVisible()

        // Assert: spinner is no longer visible within 6 seconds
        await expect(refundSpinner2).not.toBeVisible({ timeout: 6000 })
        console.log("Part 8 Done")    }
)