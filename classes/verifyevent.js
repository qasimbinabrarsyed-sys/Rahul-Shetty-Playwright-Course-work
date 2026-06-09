import { expect } from '@playwright/test';

export class verifyevent
{
    constructor(page)
    {
        this.page = page;
        this.navEvents = page.locator("#nav-events");
        this.eventCards = page.locator('[data-testid="event-card"]');
    }

    async verifycardandseatcount(eventTitle)
    {
        await this.navEvents.click();
        await expect(this.eventCards.first()).toBeVisible();
        let matchedCard = this.eventCards.filter({ hasText: eventTitle });
        matchedCard = matchedCard.first();
        await expect(matchedCard).toBeVisible({ timeout: 5000 });
        const seatText = await matchedCard.locator("text=seat").innerText();
        let seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10);
        console.log(`Seats before booking: ${seatsBeforeBooking}`);
        return {matchedCard, seatsBeforeBooking, seatText};
    }
}