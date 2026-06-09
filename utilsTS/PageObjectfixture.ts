import {test as base} from '@playwright/test';
interface testDataForOrder { //instead of interface this can also be type
    userName: string;
    password: string;
    url: string;
    productName: string;
    checkoutList: string[];
};
const customtest = base.extend<{testDataForOrder:testDataForOrder}>(
{
    testDataForOrder: {
        userName : "qasimbinabrarsyed@gmail.com",
        password : "Code!2345",
        url : "https://rahulshettyacademy.com/client/#/auth/login",
        productName : "ZARA COAT 3",
        checkoutList : ["4200000000000024", "123", "Qasim", "Coupon", "qasimbinabrarsyed@gmail.com"]
    }
}
)

export {customtest};