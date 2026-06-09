import {Page,Locator} from '@playwright/test'
export class login
{
    page:Page;
    username: Locator;
    password: Locator;
    loginButton: Locator;
    waitState: Locator;

    constructor(page:Page)
    {
        this.page = page
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.loginButton = page.locator("#login");
        this.waitState = page.locator("div.card-body>h5>b")
    }

    async loginWithValid (userName:string, password:string, url:string)
    {
        await this.page.goto(url);
        await this.username.fill(userName);
        await this.password.fill(password)
        await this.loginButton.click();
        await this.waitState.first().waitFor();
    }
}