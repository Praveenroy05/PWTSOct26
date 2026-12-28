import { Locator, Page } from '@playwright/test'

export class SauceDemoCheckoutCompletePage {
    confirmationMessage: Locator

    constructor(page: Page) {
        this.confirmationMessage = page.locator('[data-test="complete-header"]')
    }
}
