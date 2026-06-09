import {Before, After, BeforeStep, AfterStep} from '@cucumber/cucumber'
import {manager} from '../../pageobjects/manager.js'
import { chromium} from '@playwright/test'

//Before({tags: '@fail'},async function () it can also be initiated like this to reun hooks only for features 
// with certain tags involved
Before(async function () 
    {
        const browser = await chromium.launch({headless: true});
        const context = await browser.newContext()
        this.page = await context.newPage()

        this.managerOP = new manager(this.page);
    }
)

BeforeStep(async function () {
    
})

AfterStep(async function ({result}) 
    {
        if (result.status === 'FAILED')
        {
            await this.page.screenshot({path: "SS.png"});
        }
    }
)

After(async function ()
    {
        console.log("ITS DONE!")
    }
)