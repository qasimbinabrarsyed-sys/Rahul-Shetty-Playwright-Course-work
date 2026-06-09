//import {test} from '@playwright/test';
import {customtest} from '../utils/PageObjectfixture.js' // This fixture is the unique thing here
import {manager} from '../pageobjects/manager.js';

customtest("e2e", async ({browser, testDataForOrder})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()

        const managerOP = new manager(page);

        const loginPage = managerOP.getLoginPage();
        await loginPage.loginWithValid(testDataForOrder.userName, testDataForOrder.password, testDataForOrder.url);

        const dashboard = managerOP.getDashboadPage();
        await dashboard.dashPage(testDataForOrder.productName);
        
        const cartPage = managerOP.getCartPage();
        await cartPage.cartPageHandling();

        const checkoutPage = managerOP.getCheckoutPage();
        await checkoutPage.checkOutPageFunctions(testDataForOrder.checkoutList);

        const recepPage = managerOP.getRecepPage();
        const b = await recepPage.split();

        const finalP = managerOP.getFinalPage();
        await finalP.finalPage(b);
    }
)