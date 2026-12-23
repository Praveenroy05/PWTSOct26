import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'


test("Login into application with correct credentials", {tag: ['@smoke', '@regression']}, async ({page})=>{
    const lp = new LoginPage(page)
    await lp.launchURL(process.env.BASE_URL!)
    await lp.loginIntoApplication(process.env.EMAIL!, process.env.PASSWORD!)
    await expect(lp.homePageIdentifier).toBeVisible()
})

test("@regression Login into application with incorrect credentials", async ({page})=>{
    const lp = new LoginPage(page)
    await lp.launchURL(process.env.BASE_URL!)
    await lp.invalidLogin(process.env.EMAIL!, process.env.INCORRECT_PASSWORD!)
    await expect(lp.errorMessage).toHaveText(process.env.ERROR_MESSAGE!)
    
})



