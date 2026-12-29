import { Locator, Page } from '@playwright/test'

export class PracticeTestLoginPage {
    private page: Page
    private username: Locator
    private password: Locator
    private submitButton: Locator
    errorMessage: Locator

    constructor(page: Page) {
        this.page = page
        this.username = page.getByRole('textbox', { name: 'Username' })
        this.password = page.getByRole('textbox', { name: 'Password' })
        this.submitButton = page.getByRole('button', { name: 'Submit' })
        this.errorMessage = page.locator('#error')
    }

    async open() {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/')
    }

    async enterCredentials(username: string, password: string) {
        await this.username.fill(username)
        await this.password.fill(password)
    }

    async submit() {
        await this.submitButton.click()
    }

    async login(username: string, password: string) {
        await this.enterCredentials(username, password)
        await this.submit()
    }
}
