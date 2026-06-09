import {Locator, Page} from "@playwright/test";
export class s1form
{
    page: Page;
    firstName: Locator;
    lastName: Locator;
    postalCode: Locator;
    continueButton: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continueButton = page.locator("#continue");
    }

    async fillForm(firstName:string, lastName:string, postalCode:string)
    {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
        await this.continueButton.click();
    }
}