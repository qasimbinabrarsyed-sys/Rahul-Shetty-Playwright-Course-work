const { Given, When, Then } = require('@cucumber/cucumber');
const { s1manager } = require('../../classes/s1manager');
const variables = require('../../utilsTS/s1data.json');

let s1Manager;

Given('I log into the application with the following credentials:', async function () {
  const browser = await this.browser.newContext();
  const page = await browser.newPage();
  s1Manager = new s1manager(page);
  await s1Manager.loginWithValid(variables.userName, variables.password, variables.url);
});

When('I add items to the cart and navigate to the cart page', async function () {
  await s1Manager.addToCartAndGoToCart();
});

Then('I proceed to checkout', async function () {
  await s1Manager.checkoutfun();
});

Then('I fill the form with the following details:', async function () {
  await s1Manager.fillForm(variables.firstName, variables.lastName, variables.postalCode);
});

Then('I confirm the order', async function () {
  await s1Manager.confirmOrder();
});

Then('I verify the final check is successful', async function () {
  await s1Manager.finalCheck();
});