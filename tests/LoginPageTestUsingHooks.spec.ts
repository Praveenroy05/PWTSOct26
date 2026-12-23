import {test, expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'

const url = "https://rahulshettyacademy.com/client"
const username = "testnHNK@gmail.com"
const password = "Testing@1234"
const incorrectPassword = "Test"

test.describe.configure({mode:'serial'})

let lp : LoginPage
test.beforeEach(async ({page})=>{
    lp = new LoginPage(page)
    await lp.launchURL(url)
})

test.describe("Login Page Test Cases", async ()=>{
    test("Login into application with correct credentials", async ({page})=>{
        await test.step("Login into application", async ()=>{
            await lp.loginIntoApplication(username, password)
        })
        await test.step("Validate if login is successful", async ()=>{
            await expect(lp.homePageIdentifier).toBeVisible()
        })
    })

    test("Login into application with incorrect credentials", async ({page})=>{
        await lp.invalidLogin(username, incorrectPassword)
        await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
        
    })

})

// Hooks


