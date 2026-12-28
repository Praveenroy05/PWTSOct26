import { randomInt } from 'node:crypto'
import { expect, test } from '@playwright/test'
import { SauceDemoCartPage } from '../pages/SauceDemoCartPage'
import { SauceDemoCheckoutCompletePage } from '../pages/SauceDemoCheckoutCompletePage'
import { SauceDemoCheckoutInformationPage } from '../pages/SauceDemoCheckoutInformationPage'
import { SauceDemoCheckoutOverviewPage } from '../pages/SauceDemoCheckoutOverviewPage'
import { SauceDemoInventoryPage } from '../pages/SauceDemoInventoryPage'
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage'

const url = 'https://www.saucedemo.com/'
const username = 'standard_user'
const password = 'secret_sauce'
const productName = 'Sauce Labs Backpack'

test('Complete a purchase for Sauce Labs Backpack', async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page)
    const inventoryPage = new SauceDemoInventoryPage(page)
    const cartPage = new SauceDemoCartPage(page)
    const checkoutInformationPage = new SauceDemoCheckoutInformationPage(page)
    const checkoutOverviewPage = new SauceDemoCheckoutOverviewPage(page)
    const checkoutCompletePage = new SauceDemoCheckoutCompletePage(page)
    const firstName = `Taylor${randomInt(1000, 10000)}`
    const lastName = `Morgan${randomInt(1000, 10000)}`
    const postalCode = String(randomInt(10000, 100000))

    await loginPage.launchURL(url)
    await loginPage.login(username, password)
    await inventoryPage.addProductToCart(productName)
    await inventoryPage.openCart()
    await cartPage.startCheckout()
    await checkoutInformationPage.enterInformation(firstName, lastName, postalCode)
    await checkoutInformationPage.continueCheckout()
    await checkoutOverviewPage.finishCheckout()

    await expect(checkoutCompletePage.confirmationMessage).toHaveText('Thank you for your order!')
})
