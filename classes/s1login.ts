import { Page, Locator } from "@playwright/test";
export class s1login
{
    page: Page;
    username: Locator;
    password: Locator;
    loginButton: Locator;
    constructor(page: Page)
    {
        this.page = page;
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login-button");
    }

    async loginWithValid (userName:string, password:string, url:string)
    {
        await this.page.goto(url);
        await this.username.fill(userName);
        await this.password.fill(password)
        await this.loginButton.click();
        await this.page.waitForLoadState("networkidle");
    }
}