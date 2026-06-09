import { expect } from '@playwright/test';
export class eventpage
{
    constructor(page)
    {
        this.page = page;
        this.adminBtn = page.getByRole('button', { name: 'Admin' });
        this.eventsLink = page.locator("a.flex").nth(1);
        this.eventTitleInput = page.locator("#event-title-input");
        this.eventDescriptionInput = page.locator("#admin-event-form textarea");
        this.cityInput = page.getByLabel("City");
        this.venueInput = page.getByLabel("Venue");
        this.dateTimeInput = page.getByLabel("Event Date & Time");
        this.priceInput = page.getByLabel("Price ($)");
        this.seatsInput = page.getByLabel("Total Seats");
        this.addEventBtn = page.locator("#add-event-btn");
        this.successMessage = page.getByText('Event created!');
    }

    async createEvent(title, description, city, venue, dateTime, price, seats)
    {
        await this.adminBtn.click();
        await this.eventsLink.click();
        await this.eventTitleInput.fill(title);
        await this.eventDescriptionInput.fill(description);
        await this.cityInput.fill(city);
        await this.venueInput.fill(venue);
        await this.dateTimeInput.fill(dateTime);
        await this.priceInput.fill(price);
        await this.seatsInput.fill(seats);
        await this.addEventBtn.click();
        await expect(this.successMessage).toHaveText("Event created!");
    }
}