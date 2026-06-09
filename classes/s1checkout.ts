import { Locator, Page, expect } from "@playwright/test";
export class s1checkout
{
    page: Page;
    titlecheck: Locator;
    checkout: Locator;
    constructor(page: Page)
    {
        this.page = page;
        this.titlecheck = page.locator(".inventory_item_name")
        this.checkout = page.locator("#checkout");
    }

    async checkoutfun()
    {
        await expect(this.titlecheck).toHaveText("Sauce Labs Backpack");
        await this.checkout.click();
    }
}