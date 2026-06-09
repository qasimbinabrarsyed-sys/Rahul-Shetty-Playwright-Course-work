import {test, expect, request} from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const API_URL = BASE_URL + '/api';

async function loginAS(page, gmailuser, password)
{
    await page.goto(BASE_URL)
    await page.locator("#email").fill(gmailuser)
    await page.locator("#password").fill(password)
    await page.locator("#login-btn").click()
    await page.waitForLoadState('networkidle')
}

test("API Assignment 2", async ({browser})=>
    {
        const context =await browser.newContext()
        const page = await context.newPage()
        const apicontext = await request.newContext()

        // Step 1: Mock the API response to return four events
        const loginA = await apicontext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login', 
            {
                data: {
                    email: "qasimdummy@yahoo.com",
                    password: "Dummy!2345"
                }
            }
        )
        await expect(loginA).toBeTruthy()
        const loginResponse = await loginA.json()
        const token = loginResponse.token
        console.log("Step 1 Done!")

        // Step 2
        const eventG = await apicontext.get('https://api.eventhub.rahulshettyacademy.com/api/events',
            {
                headers: {
                     'Authorization': `Bearer ${token}`
                }
            }
        )
        await expect(eventG).toBeTruthy()
        const eventResponse = await eventG.json()
        const eventID = eventResponse.data[0].id  
        console.log("Step 2 Done!")

        // Step 3
        const booking = await apicontext.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
            {
                data:
                {
                    eventId: eventID,
                    customerName: 'Qasim Yahoo',
                    customerEmail: 'qasimdummy@yahoo.com',
                    customerPhone: 1234567890,
                    quantity: 1
                },

                headers: {
                     'Authorization': `Bearer ${token}`
                }
            }
        )
        await expect(booking).toBeTruthy()
        const bookingResponse = await booking.json()
        const dataId = bookingResponse.data.id
        console.log(bookingResponse)
        console.log(dataId)
        console.log('Step 3 Done!')

        // Step 4
        await loginAS(page, 'qasimdummy@gmail.com', 'Dummy!2345')
        console.log("Step 4 Done!")

        // Step 5
        await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${dataId}`)
        await page.waitForLoadState('networkidle');
        console.log("Step 5 Done!")

        // Step 6
        await expect(page.getByText('Access Denied')).toBeVisible()
        await expect(page.getByText('You are not authorized to view this booking')).toBeVisible()
        console.log("Step 6 Done!")
    }
)