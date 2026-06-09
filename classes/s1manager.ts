import { s1login } from '../classes/s1login';
import { s1mainpage } from '../classes/s1mainpage';
import { s1checkout } from '../classes/s1checkout';
import { s1form } from '../classes/s1form';
import { s1confirmation } from '../classes/s1confirmation';
import { s1final } from '../classes/s1final';
import { Page } from '@playwright/test';
export class s1manager{
    s1Login: s1login;
    s1MainPage: s1mainpage;
    s1Checkout: s1checkout;
    s1Form: s1form;
    s1Confirmation: s1confirmation;
    s1Final: s1final;

    constructor(page: Page)
    {
        this.s1Login = new s1login(page);
        this.s1MainPage = new s1mainpage(page);
        this.s1Checkout = new s1checkout(page);
        this.s1Form = new s1form(page);
        this.s1Confirmation = new s1confirmation(page);
        this.s1Final = new s1final(page);
    }

    loginWithValid(userName:string, password:string, url:string)
    {
        return this.s1Login.loginWithValid(userName, password, url);
    }

    addToCartAndGoToCart()
    {
        return this.s1MainPage.addToCartAndGoToCart();
    }

    checkoutfun()    {
        return this.s1Checkout.checkoutfun();
    }

    fillForm(firstName:string, lastName:string, postalCode:string)
    {
        return this.s1Form.fillForm(firstName, lastName, postalCode);
    }

    confirmOrder()
    {
        return this.s1Confirmation.confirmOrder();
    }

    finalCheck()
    {
        return this.s1Final.finalCheck();
    }
}