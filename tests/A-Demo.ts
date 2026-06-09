import { Page, Locator } from '@playwright/test';
let strring : string = "Hello World";
console.log(strring);

let nummber : number = 25;
console.log(nummber);

let booolean : boolean = true;
console.log(booolean);

let arrray : number [] = [1,2,3,4];
for (let i:number=0; i<4 ; i++)
{
    console.log(arrray[i])
};

let a:any = "here its a string";
console.log(a);

a = 23;
console.log(a)

//npx ts-node "C:\Qasim\New folder (2)\Playwright\tests\A-Demo.ts" for typescript running

function add (number1: number, number2: number) : number
{
    return number1 + number2;
}


let object:{name:string, age:number} = 
{
    name : "Titu",
    age : 10
}


class test 
{
    variable: Locator;
    constructor({page} : {page: Page})
    {
        this.variable = page.locator("h3:has-text('ZARA COAT 3')");
    }
}

