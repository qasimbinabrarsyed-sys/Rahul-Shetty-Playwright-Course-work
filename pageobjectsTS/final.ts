import { expect, Locator, Page } from '@playwright/test';
export class final
{
    counter: Locator;
    match: Locator;
    email: Locator;
    constructor(page:Page)
    {
        this.counter = page.locator("table.table tr.ng-star-inserted");
        this.match = page.locator("table.table tr.ng-star-inserted th[scope='row']");
        this.email = page.locator(".email-title");
    }

    async finalPage (b:string)
    {
        const rows = await this.counter.count()
                for (let j=0;j<rows;j++)
                {
                    if(await this.match.nth(j).textContent() === b)
                    {
                        await this.counter.locator("button:has-text('View')").nth(j).click()
                        break;
                    }
                }
                const bool = (await this.email.textContent())?.includes(" order summary ")
                expect(bool).toBeTruthy()
    }
}