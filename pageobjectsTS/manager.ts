import {login} from '../pageobjects/login.js';
import {dash} from '../pageobjects/dash.js';
import {cart} from '../pageobjects/cart.js';
import {checkout} from '../pageobjects/checkout.js';
import {recep} from '../pageobjects/recep.js';
import {final} from '../pageobjects/final.js'
import {Page} from '@playwright/test'

export class manager
{
    page : Page;
    loginPage: login;
    dashboardPage: dash;
    cartPage: cart;
    checkoutPage: checkout;
    recepPage: recep;
    finalPage: final;

    constructor(page:Page)
    {
        this.page = page;
        this.loginPage = new login(this.page);
        this.dashboardPage = new dash(this.page);
        this.cartPage = new cart(this.page);
        this.checkoutPage = new checkout(this.page);
        this.recepPage = new recep(this.page);
        this.finalPage = new final(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getDashboadPage()
    {
        return this.dashboardPage;
    }

    getCartPage()
    {
        return this.cartPage;
    }

    getCheckoutPage()
    {
        return this.checkoutPage;
    }

    getRecepPage()
    {
        return this.recepPage;
    }

    getFinalPage()
    {
        return this.finalPage;
    }
}