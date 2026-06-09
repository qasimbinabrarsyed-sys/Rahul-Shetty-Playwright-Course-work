import { expect } from "@playwright/test";
export class bookingdet
{
    constructor(page)
    {
        this.page = page;
        this.viewBookingButton = page.getByRole("button", { name: "View My Bookings" });
        this.bookingCard = page.locator("#booking-card");
    }

    async verifyBookingDetails(bookingRef,url,eventTitle)
    {
        await this.viewBookingButton.click();
        await this.page.waitForURL(url);
        await expect(this.page).toHaveURL(url);
        const bookingCards = await this.bookingCard;
        await expect(bookingCards.first()).toBeVisible({ timeout: 5000 });
        const matchedBookingCard = bookingCards.filter({ has: this.page.locator(`.booking-ref:has-text("${bookingRef}")`) })
        await expect(matchedBookingCard).toBeVisible()
        await expect(matchedBookingCard).toContainText(eventTitle)
    }
}