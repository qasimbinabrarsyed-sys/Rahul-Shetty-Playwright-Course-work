import { expect } from "allure-playwright";

export class booking
{
    constructor(page)
    {
        this.page = page;
        this.count = page.locator("#ticket-count");
        this.nameInput = page.getByLabel("Full Name");
        this.emailInput = page.locator("#customer-email");
        this.phoneInput = page.getByPlaceholder("+91 98765 43210");
        this.confirmBookingButton = page.locator(".confirm-booking-btn");
    }

    async fillBookingDetails(name, email, phone)
    {
        await expect(this.count).toHaveCount(1);
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);
        await this.confirmBookingButton.click();
    }
}