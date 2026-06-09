import { request, test, expect } from "@playwright/test"; // Import necessary modules from Playwright

test("API Response Tests", async ({browser}) => {
    const context = await browser.newContext(); // Create a new browser context
    const page = await context.newPage(); // Open a new page in the browser context
    let fakeResponse; // Variable to store the fake API response

    // Intercept the login API request and provide a fake response
    await page.route("https://api.eventhub.rahulshettyacademy.com/api/auth/login", async route => {
        fakeResponse = {
            status: 7000, // Custom status code for the fake response
            body: JSON.stringify({
                success: true, // Indicate success in the fake response
                error: "You understand some of it now?" // Custom error message
            })
        };

        route.fulfill(fakeResponse); // Fulfill the intercepted request with the fake response
    });

    // Navigate to the login page
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    await page.locator("#email").fill("student00013@gmail.com"); // Fill in the email field
    await page.locator("#password").fill("secret123"); // Fill in the password field
    await page.locator("#login-btn").click(); // Click the login button
    console.log(fakeResponse); // Log the fake response to the console

    // Intercept the events API request and redirect it to the bookings API
    await page.route("https://api.eventhub.rahulshettyacademy.com/api/events", route => 
        route.continue({ url: "https://api.eventhub.rahulshettyacademy.com/api/bookings" })
    );

    await page.pause(); // Pause the execution for debugging
});