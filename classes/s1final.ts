import{Locator, Page, expect} from "@playwright/test";
export class s1final
{
    page: Page;
    thankYou: Locator;
    mainPage: Locator;
    pageTitle: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.thankYou = page.locator(".complete-header");
        this.mainPage = page.locator("#back-to-products");
        this.pageTitle = page.locator(".app_logo");
    }

    async finalCheck()
    {
        await expect(this.thankYou).toHaveText("Thank you for your order!");
        await this.mainPage.click();
        await expect(this.pageTitle).toHaveText("Swag Labs");
    }
}