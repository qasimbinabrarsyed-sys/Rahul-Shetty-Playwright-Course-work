import {Locator, Page} from '@playwright/test' 

export class recep 
{
    textSplit: Locator;
    ordersPage: Locator;
    nextPage: Locator;
    constructor(page:Page)
    {
        this.textSplit = page.locator("td.em-spacer-1 label.ng-star-inserted");
        this.ordersPage = page.locator("[routerlink*='/dashboard']");
        this.nextPage = page.locator("table.table tr.ng-star-inserted");
    }

    async split (): Promise<string>
    {
        const onumber = await this.textSplit.textContent()
        const a = onumber!.split(" | "); //remember we added the ! for typescript because that gaurentees the tS system that my variable from 
        // the site will not be empty 
        const b = a[1].split(" ")[0];
        await this.ordersPage.nth(2).click()
        await this.nextPage.first().waitFor()
        return b;
    }
}