import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'

const url = "https://rahulshettyacademy.com/client"

test("Login into application", async ({page})=>{

    let lp = new LoginPage(page)
    await lp.launchURL(url)
    await lp.loginIntoApplication()
    await expect(lp.homePageIdentifier).toBeVisible()

})