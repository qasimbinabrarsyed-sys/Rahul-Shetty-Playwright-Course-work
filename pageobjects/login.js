export class login
{
    constructor(page)
    {
        this.page = page
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.loginButton = page.locator("#login");
        this.waitState = page.locator("div.card-body>h5>b")
    }

    async loginWithValid (userName, password, url)
    {
        await this.page.goto(url);
        await this.username.fill(userName);
        await this.password.fill(password)
        await this.loginButton.click();
        await this.waitState.first().waitFor();
    }
}