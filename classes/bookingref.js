import { expect } from '@playwright/test';
export class bookingref
{
    constructor(page)
    {
        this.page = page;
        this.bookingReference = page.locator(".booking-ref");
    }

    async verifyBookingReference()
    {
        await expect(this.bookingReference.first()).toBeVisible({ timeout: 5000 });
        const bookingRefText = await this.bookingReference.first().innerText();
        return bookingRefText;
    }
}