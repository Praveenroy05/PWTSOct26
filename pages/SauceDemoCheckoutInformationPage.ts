import { Locator, Page } from '@playwright/test'

export class SauceDemoCheckoutInformationPage {
    private firstName: Locator
    private lastName: Locator
    private postalCode: Locator
    private page: Page

    constructor(page: Page) {
        this.page = page
        this.firstName = this.page.locator('[data-test="firstName"]')
        this.lastName = this.page.locator('[data-test="lastName"]')
        this.postalCode = this.page.locator('[data-test="postalCode"]')
    }

    async enterInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstName.fill(firstName)
        await this.lastName.fill(lastName)
        await this.postalCode.fill(postalCode)
    }

    async continueCheckout() {
        await this.page.getByRole('button', { name: 'Continue' }).click()
    }
}
