import { test, expect } from '@playwright/test';

test('@Web e2e', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  await page.getByPlaceholder('Email address').fill('qasimbinabrarsyed@gmail.com');
  await page.getByPlaceholder('Password').fill('Code!2345');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByText('ZARA COAT 3').first().waitFor();
  const count = await page.getByText('ZARA COAT 3').count();

  for (let i = 0; i < count; i++) {
    if ((await page.getByText('ZARA COAT 3').nth(i).textContent()) === 'ZARA COAT 3') {
      await page.getByRole('button', { name: 'Add To Cart' }).nth(i).click();
      await page.getByRole('button', { name: 'Add To Cart' }).nth(i).isVisible();
      break;
    }
  }

  await page.getByRole('button', { name: 'Cart' }).click();
  await page.getByRole('listitem', { name: 'Cart Item' }).first().waitFor();
  await page.getByText('ZARA COAT 3').isVisible();

  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('Card Number').fill('4200000000000024');
  await page.getByPlaceholder('Expiry').fill('123');
  await page.getByPlaceholder('Name').fill('Qasim');
  await page.getByPlaceholder('Field3').fill('Coupon');
  await page.getByPlaceholder('Email').fill('qasimbinabrarsyed@gmail.com');

  await page.getByPlaceholder('Country').pressSequentially('pa', { delay: 150 });
  await page.getByRole('button', { name: 'Pakistan' }).click();
  await expect(page.getByText('qasimbinabrarsyed@gmail.com')).toHaveText('qasimbinabrarsyed@gmail.com');
  await page.getByRole('button', { name: 'Place Order' }).click();

  await expect(page.getByText('Thankyou for the order.')).toHaveText('Thankyou for the order.');

  const onumber = await page.getByText('Order Number').textContent();
  const orderNumber = onumber?.split(' | ')[1].split(' ')[0];
  console.log(orderNumber);

  await page.getByRole('link', { name: 'Orders' }).click();
  await page.getByRole('row', { name: 'Order Row' }).first().waitFor();
  const rows = await page.getByRole('row', { name: 'Order Row' }).count();

  for (let j = 0; j < rows; j++) {
    if ((await page.getByRole('row', { name: 'Order Row' }).nth(j).textContent()) === orderNumber) {
      await page.getByRole('button', { name: 'View' }).nth(j).click();
      break;
    }
  }

  const isOrderSummaryVisible = (await page.getByText('Order Summary').textContent())?.includes('order summary');
  expect(isOrderSummaryVisible).toBeTruthy();
});