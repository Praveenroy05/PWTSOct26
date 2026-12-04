import {test, expect} from '@playwright/test'

// 1. Screenshot of the page
// 2. Screenshot of an element
// 3. Screenshot of the full page

// screenshot({path})


test("Screenshot of the page", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.screenshot({path:'screenshot/page.jpeg'})

})


test("Screenshot of an element", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    await page.getByPlaceholder("Enter Name").screenshot({path:'screenshot/element.png'})

})

test("Screenshot of the full page", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.screenshot({path:'screenshot/fullPage.jpeg', fullPage:true})

})

