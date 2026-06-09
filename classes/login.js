import { expect } from '@playwright/test';
export class login
{
    constructor(page)
    {
        this.page = page;
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login-btn");
        this.waitState = page.locator('#nav-events');
    }

    async loginFunction (userName, password, url, apiContext)
    {
        // await this.page.goto(url);
        // await this.email.fill(userName);
        // await this.password.fill(password);
        // await this.loginButton.click();
        // await this.waitState.first().waitFor();
        const login = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", 
            {
                data:
                {
                    "email": userName,
                    "password": password
                }
            }
        )
        expect(login.ok()).toBeTruthy();
        const loginResponse = await login.json();
        const token = loginResponse.token;

        await this.page.goto(url);
        // ✅ Correct key name found in DevTools → Application → Local Storage
        await this.page.evaluate((t) => localStorage.setItem('eventhub_token', t), token);
        await this.page.goto(url); // Navigate again so app boots with token present
        await this.waitState.first().waitFor({ timeout: 15000 });
        return token;
    }
}