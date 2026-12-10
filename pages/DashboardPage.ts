// Locators and methods related to Dashboard Page ONLY

import { Locator, Page } from "@playwright/test";

export class DashboardPage{

    private page: Page
    private products: Locator
    addToCartMessage: Locator
    viewPageProductPrice: Locator
    viewPageProductName: Locator
    homePageProductPrice: string | null


    constructor(page: Page){
        this.page = page
        this.products = this.page.locator("div.card-body")
        this.addToCartMessage = this.page.locator("#toast-container")
        this.viewPageProductName = this.page.locator("div.rtl-text h2")
        this.viewPageProductPrice = this.page.locator("div.rtl-text h3")
        this.homePageProductPrice = ""
    }


    // div.card-body

    // count() - Return the total number of matching element with the locator
    // waitFor() - wait for an element on the page
    // this.page.locator("div.card-body").locator("b")
    // div.card-body b



    async searchProduct(productName:string, index:number){
        await this.products.first().waitFor()
        const countOfProducts = await this.products.count()

        for(let i=0; i<countOfProducts; i++){
            const productText = await this.products.nth(i).locator("b").textContent()
            if(productText == productName){
                this.homePageProductPrice = await this.products.nth(i).locator("div.text-muted").textContent()
                await this.products.nth(i).locator("button").nth(index).click()
                break
            }
        }

    }




}