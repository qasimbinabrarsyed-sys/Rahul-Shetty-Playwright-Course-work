import { test, expect } from '@playwright/test';

function futureDateValue(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 16); // Returns date in 'YYYY-MM-DDTHH:mm' format
}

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

        //Part 2: Create a new event
        await page.getByRole('button', { name: 'Admin' }).click()
        await page.locator("a.flex").nth(1).click()
        await page.locator("#event-title-input").fill("Testing")
        await page.locator("#admin-event-form textarea").fill("This is a test event")
        await page.getByLabel("City").fill("Karachi")
        await page.getByLabel("Venue").fill("Expo Center")
        await page.getByLabel("Event Date & Time").fill(futureDateValue(7))
        await page.getByLabel("Price ($)").fill("100")
        await page.getByLabel("Total Seats").fill("50")
        await page.locator("#add-event-btn").click()
        await expect(page.getByText('Event created!')).toHaveText("Event created!")
        console.log("Part 2 Done")

        //Part 3: Verify event card and seat count
        await page.locator("#nav-events").click()
        const eventCards = await page.locator('[data-testid="event-card"]')
        await expect(eventCards.first()).toBeVisible()
        const eventTitle = "Testing"
        let matchedCard = eventCards.filter({ hasText: eventTitle })
        matchedCard = matchedCard.first()
        await expect(matchedCard).toBeVisible({ timeout: 5000 })
        const seatText = await matchedCard.locator("text=seat").innerText()
        let seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10)
        console.log(`Seats before booking: ${seatsBeforeBooking}`)
        console.log("Part 3 Done")

        //Part 4: Book the event
        await matchedCard.locator("[data-testid='book-now-btn']").click()
        console.log("Part 4 Done")

        //Part 5: Fill booking details
        await expect (page.locator("#ticket-count")).toHaveCount(1);
        await page.getByLabel("Full Name").fill("Qasim")
        await page.locator("#customer-email").fill("qasimbinabrarsyed@gmail.com")
        await page.getByPlaceholder("+91 98765 43210").fill("03001234567")
        await page.locator(".confirm-booking-btn").click()
        console.log("Part 5 Done")

        //Part 6: Verify booking reference
        await expect(page.locator(".booking-ref").first()).toBeVisible()
        const bookingRef = await page.locator(".booking-ref").first().innerText()
        console.log("Part 6 Done")

        //Part 7: Verify booking details
        await page.getByRole("button", { name: "View My Bookings" }).click()
        await page.waitForURL("https://eventhub.rahulshettyacademy.com/bookings")
        await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings")
        const bookingCards = await page.locator("#booking-card")
        await expect(bookingCards.first()).toBeVisible()
        const matchedBookingCard = bookingCards.filter({ has: page.locator(`.booking-ref:has-text("${bookingRef}")`) })
        await expect(matchedBookingCard).toBeVisible()
        await expect(matchedBookingCard).toContainText(eventTitle)
        console.log("Part 7 Done")

        //Part 8: Verify seat count after booking
        await page.locator("#nav-events").click()
        await page.waitForTimeout(5000)
        await expect(eventCards.first()).toBeVisible()
        let matchedCart = eventCards.filter({ hasText: eventTitle })
        await expect(matchedCart.first()).toBeVisible()
        const seatsAfterBooking = parseInt(seatText.match(/\d+/)[0], 10)
        await expect(seatsAfterBooking).toStrictEqual(seatsBeforeBooking)
        console.log("Part 8 Done")

    }
)

