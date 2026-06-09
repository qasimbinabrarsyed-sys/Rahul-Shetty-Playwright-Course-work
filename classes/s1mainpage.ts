import {Locator, Page} from "@playwright/test";
export class s1mainpage
{
    page: Page;
    addToCart: Locator;
    shoppingCart: Locator;
    constructor(page: Page)
    {
        this.page = page;
        this.addToCart = page.locator("#add-to-cart-sauce-labs-backpack");
        this.shoppingCart = page.locator(".shopping_cart_link");
    }

    async addToCartAndGoToCart()
    {
        await this.addToCart.click();
        await this.shoppingCart.click();
    }
}