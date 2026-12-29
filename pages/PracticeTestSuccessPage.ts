import { Locator, Page } from '@playwright/test'

export class PracticeTestSuccessPage {
    private page: Page
    successHeading: Locator
    successMessage: Locator
    logoutLink: Locator

    constructor(page: Page) {
        this.page = page
        this.successHeading = page.getByRole('heading', { name: 'Logged In Successfully' })
        this.successMessage = page.getByText(/Congratulations student\. You successfully logged in!/) 
        this.logoutLink = page.getByRole('link', { name: 'Log out' })
    }

    async openDirectly() {
        await this.page.goto('https://practicetestautomation.com/logged-in-successfully/')
    }

    async logout() {
        await this.logoutLink.click()
    }
}
