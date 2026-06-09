import {test} from '@playwright/test';
import {login} from '../pageobjects/login.js';
import {dash} from '../pageobjects/dash.js';
import {cart} from '../pageobjects/cart.js';
import {checkout} from '../pageobjects/checkout.js';
import {recep} from '../pageobjects/recep.js';
import {final} from '../pageobjects/final.js'

test("e2e", async ({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        const userName = "qasimbinabrarsyed@gmail.com"
        const password = "Code!2345"
        const url = "https://rahulshettyacademy.com/client/#/auth/login"
        const productName = "ZARA COAT 3"
        const checkoutList = ["4200000000000024", "123", "Qasim", "Coupon", "qasimbinabrarsyed@gmail.com"]


        const loginPage = new login(page);
        await loginPage.loginWithValid(userName, password, url);

        const dashboard = new dash(page);
        await dashboard.dashPage(productName);
        
        const cartPage = new cart(page);
        await cartPage.cartPageHandling();

        const checkoutPage = new checkout(page);
        await checkoutPage.checkOutPageFunctions(checkoutList);

        const recepPage = new recep(page);
        const b = await recepPage.split();

        const finalP = new final(page);
        await finalP.finalPage(b);
    }
)