import { test, expect } from "@playwright/test";

test("API Response Tests", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  // Login
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await page.pause();
  await page.locator("#email").fill("student00013@gmail.com");
  await page.locator("#password").fill("secret123");
  await page.locator("#login-btn").click();

  // Set up the route intercept BEFORE navigating to events page
  await page.route(
    "https://api.eventhub.rahulshettyacademy.com/api/events",
    (route) =>
      route.continue({
        url: "https://api.eventhub.rahulshettyacademy.com/api/bookings",
      })
  );

  // Go to the EVENTS page — this triggers the events API call
  // but our intercept redirects it to return bookings data instead
  await page.goto("https://eventhub.rahulshettyacademy.com/events");
  await page.waitForLoadState("networkidle");

  // Now the events page is rendering bookings data — you can
  // open DevTools > Network tab and see the events API call
  // returned bookings response instead
  await page.pause() // <-- pause here and inspect in browser DevTools

});