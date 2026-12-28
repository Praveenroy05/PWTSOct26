import { Page } from '@playwright/test'

export class SauceDemoCartPage {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    async startCheckout() {
        await this.page.getByRole('button', { name: 'Checkout' }).click()
    }
}
