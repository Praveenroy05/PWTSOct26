import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import data from '../testdata/login.json'


test("Login into application with correct credentials", async ({page})=>{
    const lp = new LoginPage(page)
    await lp.launchURL(data.url)
    await lp.loginIntoApplication(data.username, data.password)
    await expect(lp.homePageIdentifier).toBeVisible()
})

test("Login into application with incorrect credentials", async ({page})=>{
    const lp = new LoginPage(page)
    await lp.launchURL(data.url)
    await lp.invalidLogin(data.username, data.incorrectPassword)
    await expect(lp.errorMessage).toHaveText(data.errorMessage)
    
})



