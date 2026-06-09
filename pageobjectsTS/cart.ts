import {Page,Locator} from '@playwright/test'
export class cart
{
    page: Page;
    visibilityCheck: Locator;
    button: Locator;
    waitState: Locator;
    
    constructor(page:Page)
    {
        this.page = page;
        this.visibilityCheck = page.locator("h3:has-text('ZARA COAT 3')");
        this.button = page.locator("button[type='button']");
        this.waitState = page.locator(".item__title");
    }

    async cartPageHandling()
    {
        await this.visibilityCheck.isVisible();
        await this.button.last().click();
        //await this.page.pause();
        await this.waitState.waitFor();
    }
}