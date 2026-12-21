import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { ExcelUtils } from '../utils/ExcelUtils'

const filePath = "testdata/excel.xlsx"
const sheetName = "Login"

let datas: any[] | undefined = []
try{
    datas = ExcelUtils.getExcelData(filePath, sheetName)
}
catch(e){
    console.log(e)
}


let lp: LoginPage
let dp: DashboardPage

test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    dp = new DashboardPage(page) 
})

// Parametrization of the test case

for(let product of datas!){
    test(`Search and add the product to the cart for ${product.productName}`, async ()=>{
        await lp.launchURL(product.url)
        await lp.loginIntoApplication(product.username, product.password)
        await expect(lp.homePageIdentifier).toBeVisible()
        await dp.searchProduct(product.productName, 1)
        await expect(dp.addToCartMessage).toHaveText(product.cartSuccessMsg) 
    })
}
