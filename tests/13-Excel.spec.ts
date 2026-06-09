import Exceljs,{Worksheet} from "exceljs"
import {test, expect} from "@playwright/test"

async function writeExcelTest(searchText:string, replaceText:string, change:{rowChange: number, colChange: number} 
    ,filePath:string)
{
    const workbook = new Exceljs.Workbook()
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet("Sheet1")!
    const output:{row:number, column:number} = await readExcel(worksheet,searchText)

    const cell = worksheet.getCell(output.row, output.column+change.colChange)
    cell.value = replaceText
    await workbook.xlsx.writeFile(filePath)
}

async function readExcel(worksheet:Worksheet, searchText:string): Promise<{row: number, column: number}>
{
    let output:{row:number, column:number} = {row: -1, column:-1};
    worksheet.eachRow((row,rowNumber)=>
        {
            row.eachCell((cell, colNumber)=>
                {
                    if(cell.value === searchText)
                    {
                        output.row = rowNumber
                        output.column = colNumber
                    }
                }
            )
        }
    )
    return output
}

test("Upload Download Excel Files", async({browser})=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        const textSearch = "Mango"
        await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")
        const downloadWait = page.waitForEvent('download')
        await page.getByRole('button', {name: 'Download'}).click()
        const download = await downloadWait
        const filePath = await download.path()
        await writeExcelTest("Mango", "350", {rowChange:0, colChange:2}, filePath)
        await page.locator('#fileinput').setInputFiles(filePath);
        const textLocator = page.getByText(textSearch)
        const desiredRow = page.getByRole("row").filter({has: textLocator}) //Remember that thsi getByRole cost you a day
        await expect(desiredRow.locator("#cell-4-undefined")).toContainText("350")
    }
)










































