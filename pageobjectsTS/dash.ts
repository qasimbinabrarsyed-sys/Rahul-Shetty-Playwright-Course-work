import {Page,Locator} from '@playwright/test'
export class dash
{
    titles: Locator;
    titleBody: Locator;
    visibilityCheck: Locator;
    cart: Locator;
    waitState: Locator;

    constructor(page:Page)
    {
        this.titles = page.locator("div.card-body>h5>b");
        this.titleBody = page.locator("div.card-body");
        this.visibilityCheck = page.locator("button.btn.w-10.rounded i");
        this.cart = page.locator("button[routerlink*='/dashboard/cart']");
        this.waitState = page.locator("div.cart li");
    }

    async dashPage (productName:string)
    {
        const count = await this.titles.count();
        for (let i=0; i<count; i++)
        {
            if(await this.titleBody.nth(i).locator("b").textContent() === productName)
            {
                await this.titleBody.nth(i).locator("text= Add To Cart").click();
                await this.visibilityCheck.nth(i).isVisible();
                break
            }
        }
        await this.cart.click();
        await this.waitState.first().waitFor();
    }
}