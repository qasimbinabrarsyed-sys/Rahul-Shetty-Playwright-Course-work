import { expect } from '@playwright/test';
export class final
{
    constructor(page)
    {
        this.counter = page.locator("table.table tr.ng-star-inserted");
        this.match = page.locator("table.table tr.ng-star-inserted th[scope='row']");
        this.email = page.locator(".email-title");
    }

    async finalPage (b)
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