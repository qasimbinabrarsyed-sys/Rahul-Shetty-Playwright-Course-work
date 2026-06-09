import { expect } from '@playwright/test';
export class checkout
{
    constructor(page)
    {
        this.box = page.locator("input[type='text']");
        this.countryBox = page.locator("[placeholder*='Country']");
        this.country = page.locator("button:has-text(' Pakistan')");
        this.check = page.locator("div.mt-5 label[type='text']");
        this.button = page.locator(".btnn");
        this.nextPageCheck = page.locator(".hero-primary");
    }

    async checkOutPageFunctions (checkoutList)
    {
        for(let i=0; i<5; i++)
        {
            await this.box.nth(i).fill(checkoutList[i]);
        }
        await this.countryBox.pressSequentially("pa",{delay: 150});
        await this.country.click();
        await expect(this.check).toHaveText(checkoutList[4]);
        await this.button.click();
        await expect(this.nextPageCheck).toHaveText(" Thankyou for the order. ");
    }
}