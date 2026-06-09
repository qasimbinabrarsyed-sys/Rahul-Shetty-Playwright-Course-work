// npx cucumber-js features/e2e.feature --exit

import { Given, When, Then } from "@cucumber/cucumber";
import {expect} from '@playwright/test'

Given('Logging into the {string} with the right username and password: {string} and {string}',{timeout: 100000}, async function (url, userName, password) 
    {
        // const browser = await chromium.launch({headless: false});
        // const context = await browser.newContext()
        // const page = await context.newPage()
        // this.managerOP = new manager(page);

        const loginPage = this.managerOP.getLoginPage();
        await loginPage.loginWithValid(userName, password, url);
    }
);

When('I add {string} into the cart from dashboard', async function (productName) 
    {
        const dashboard = this.managerOP.getDashboadPage();
        await dashboard.dashPage(productName);
    }
);

Then('I verify that the product is present in the cart', async function () 
    {
        const cartPage = this.managerOP.getCartPage();
        await cartPage.cartPageHandling();
    }
);

When('I add information {string} on the checkout page', async function (checkoutList) 
    {
        const checkoutPage = this.managerOP.getCheckoutPage();
        await checkoutPage.checkOutPageFunctions(checkoutList);
    }
);

Then('I verify that the order is placed', async function () 
    {
        const recepPage = this.managerOP.getRecepPage();
        this.b = await recepPage.split();
    }
);

Then('I also verify that order in the Orders Page', async function () 
    {
        const finalP = this.managerOP.getFinalPage();
        await finalP.finalPage(this.b);     
    }
);

Given('Go to the site {string}', async function (string) 
    {
          await this.page.goto(string)
    }
);

When('add {string} and {string}',{timeout: 100000}, async function (string, string2) 
    {
        await this.page.locator("#username").fill(string)
        await this.page.locator("#password").fill(string2)
        await this.page.locator("#signInBtn").click()
    }
);

Then('Get Error', async function () 
    {
        await expect(this.page.locator("div[style='display: block;']")).toContainText("Incorrect")
    }
);