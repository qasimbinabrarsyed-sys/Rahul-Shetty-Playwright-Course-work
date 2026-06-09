export class recep 
{
    constructor(page)
    {
        this.textSplit = page.locator("td.em-spacer-1 label.ng-star-inserted");
        this.ordersPage = page.locator("[routerlink*='/dashboard']");
        this.nextPage = page.locator("table.table tr.ng-star-inserted");
    }

    async split ()
    {
        const onumber = await this.textSplit.textContent()
        const a = onumber.split(" | ");
        const b = a[1].split(" ")[0];
        await this.ordersPage.nth(2).click()
        await this.nextPage.first().waitFor()
        return b;
    }
}