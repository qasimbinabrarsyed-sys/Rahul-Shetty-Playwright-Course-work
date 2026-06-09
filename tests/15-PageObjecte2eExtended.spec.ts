import {test} from '@playwright/test';
import {manager} from '../pageobjectsTS/manager.ts';
import dataset from '../utilsTS/PageObjecte2eExtended.json' assert { type: 'json' };

test("e2e", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        const managerOP = new manager(page);

        const loginPage = managerOP.getLoginPage();
        await loginPage.loginWithValid(dataset.userName, dataset.password, dataset.url);

        const dashboard = managerOP.getDashboadPage();
        await dashboard.dashPage(dataset.productName);
        
        const cartPage = managerOP.getCartPage();
        await cartPage.cartPageHandling();

        const checkoutPage = managerOP.getCheckoutPage();
        await checkoutPage.checkOutPageFunctions(dataset.checkoutList);

        const recepPage = managerOP.getRecepPage();
        const b = await recepPage.split();

        const finalP = managerOP.getFinalPage();
        await finalP.finalPage(b);
    }
)