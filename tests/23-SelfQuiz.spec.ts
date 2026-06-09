import {test, expect} from '@playwright/test';
import {s1manager} from '../classes/s1manager';
import variables from '../utilsTS/s1data.json' with { type: 'json' };

test("Self Quiz", async ({browser})=> 
    {
        const contect = await browser.newContext();
        const page = await contect.newPage();
        const s1Manager = new s1manager(page);

        await s1Manager.loginWithValid(variables.userName, variables.password, variables.url);
        await s1Manager.addToCartAndGoToCart();
        await s1Manager.checkoutfun();
        await s1Manager.fillForm(variables.firstName, variables.lastName, variables.postalCode);
        await s1Manager.confirmOrder();
        await s1Manager.finalCheck();
    }
)