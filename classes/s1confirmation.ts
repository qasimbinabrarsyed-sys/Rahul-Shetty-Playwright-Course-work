import {Locator, Page, expect} from "@playwright/test";
export class s1confirmation
{
    page: Page;
    itemName: Locator;
    paymentInfo: Locator;
    finishButton: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.itemName = page.locator(".inventory_item_name");
        this.paymentInfo = page.getByTestId('payment-info-value');
        this.finishButton = page.locator("#finish");
    }

    async confirmOrder()
    {
        await expect(this.itemName).toHaveText("Sauce Labs Backpack");
        await expect(this.paymentInfo).toHaveText("SauceCard #31337");
        await this.finishButton.click();
    }
}