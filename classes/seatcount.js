import { expect } from "@playwright/test";
export class seatcount
{
    constructor(page)
    {
        this.page = page;
        this.eventCards = page.locator('[data-testid="event-card"]');
        this.eventNav = page.locator("#nav-events");
    }

    async verifySeats(eventTitle, seatsBeforeBooking, seatText)
    {
        await this.eventNav.click();
        await this.page.waitForTimeout(5000);
        await expect(this.eventCards.first()).toBeVisible();
        let matchedCard = this.eventCards.filter({ hasText: eventTitle });
        await expect(matchedCard.first()).toBeVisible({ timeout: 5000 });
        const seatsAfterBooking = parseInt(seatText.match(/\d+/)[0], 10);
        await expect(seatsAfterBooking).toStrictEqual(seatsBeforeBooking)
    }
}