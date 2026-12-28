import { Page } from '@playwright/test'

export class SauceDemoCheckoutOverviewPage {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    async finishCheckout() {
        await this.page.getByRole('button', { name: 'Finish' }).click()
    }
}
