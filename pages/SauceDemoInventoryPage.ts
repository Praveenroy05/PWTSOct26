import { Page } from '@playwright/test'

export class SauceDemoInventoryPage {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    async addProductToCart(productName: string) {
        const product = this.page
            .locator('[data-test="inventory-item"]')
            .filter({ has: this.page.getByText(productName, { exact: true }) })
        await product.getByRole('button', { name: 'Add to cart' }).click()
    }

    async openCart() {
        await this.page.locator('[data-test="shopping-cart-link"]').click()
    }
}
