import {test, expect, request} from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const credentials = {email:"qasimbinabrarsyed@gmail.com", password:"Code!2345"};

const SIX_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live',  category: 'Concert',    eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals',       category: 'Sports',     eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
    { id: 6, title: 'AI & ML Expo',    category: 'Conference',  eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

const FOUR_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live',  category: 'Concert',    eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals',       category: 'Sports',     eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};

async function loginAndGoToEvents(page)
    {
        // Navigate to the login page and fill in credentials
        await page.goto(BASE_URL)
        await page.locator("#email").fill(credentials.email)
        await page.locator("#password").fill(credentials.password)
        await page.locator("#login-btn").click()

        // Verify navigation to the events page
        await expect(page.locator('#nav-events')).toBeVisible()
        await page.locator("#nav-events").click()

        // Ensure event cards are visible
        const eventCards = await page.locator('[data-testid="event-card"]')
        await expect(eventCards.first()).toBeVisible()
    }

test("API Assignment", async ({browser})=> 
    {
        const context = await browser.newContext()
        const apicontext = await request.newContext()
        const page = await context.newPage()

        // Step 1: Mock the API response to return six events
        let mock = await page.route('**/api/events**', route => route.fulfill(
            {
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(SIX_EVENTS_RESPONSE)
            }
        ))
        console.log("Step 1 Done!")

        // Step 2: Log in and navigate to the events page
        await loginAndGoToEvents(page)
        console.log("Step 2 Done!")

        // Step 3: Verify six event cards are displayed
        let eventCards = await page.locator('[data-testid="event-card"]')
        await expect(eventCards.first()).toBeVisible()
        await expect(eventCards).toHaveCount(6)
        console.log("Step 3 Done!")

        // Step 4: Verify the banner text contains specific information
        let banner = await page.getByText(/sandbox holds up to/i);
        let bannerText = await banner.textContent()
        await expect(banner).toBeVisible()
        await expect(bannerText).toContain('9 bookings')
        console.log("Step 4 Done!")
    }
)

test("API Assignment 2", async ({browser})=> 
    {
        const context = await browser.newContext()
        const apicontext = await request.newContext()
        const page = await context.newPage()

        // Step 1: Mock the API response to return four events
        let mock = await page.route('**/api/events**', route => route.fulfill(
            {
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify(FOUR_EVENTS_RESPONSE)
            }
        ))
        console.log("Step 1 Done!")

        // Step 2: Log in and navigate to the events page
        await loginAndGoToEvents(page)
        console.log("Step 2 Done!")

        // Step 3: Verify four event cards are displayed
        let eventCards = await page.locator('[data-testid="event-card"]')
        await expect(eventCards.first()).toBeVisible()
        await expect(eventCards).toHaveCount(4)
        console.log("Step 3 Done!")

        // Step 4: Verify the banner is not visible
        let banner = await page.getByText(/sandbox holds up to/i);
        await expect(banner).not.toBeVisible()
        console.log("Step 4 Done!")
    }
)