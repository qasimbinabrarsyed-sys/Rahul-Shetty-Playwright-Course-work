import {test} from '@playwright/test';
import {manager} from '../pageobjects/manager.js';
import dataset from '../utils/PageObjectedatasets.json' assert { type: 'json' }; // this time its an array and we have 2 datasets

for(const data of dataset) // for loop
{
    test(`e2e for ${data.productName}`, async ({browser})=>
        {
            const context = await browser.newContext()
            const page = await context.newPage()

            const managerOP = new manager(page);

            const loginPage = managerOP.getLoginPage();
            await loginPage.loginWithValid(data.userName, data.password, data.url);

            const dashboard = managerOP.getDashboadPage();
            await dashboard.dashPage(data.productName);
            
            const cartPage = managerOP.getCartPage();
            await cartPage.cartPageHandling();

            const checkoutPage = managerOP.getCheckoutPage();
            await checkoutPage.checkOutPageFunctions(data.checkoutList);

            const recepPage = managerOP.getRecepPage();
            const b = await recepPage.split();

            const finalP = managerOP.getFinalPage();
            await finalP.finalPage(b);
        }
    )
}