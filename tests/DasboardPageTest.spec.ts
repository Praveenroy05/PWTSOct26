import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'


let lp: LoginPage
let dp: DashboardPage
test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    dp = new DashboardPage(page)
    await lp.launchURL()
    

})

test("Search and add the product to the cart", async ()=>{
    
})

test("Search and view the product details", async ()=>{
    
})