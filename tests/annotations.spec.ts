// Annotations

/*

1. test.skip() - Marks the test as irrelevant. Playwright doesn't run such test cases.

2. test.fail() - Mark the test as failing test cases.

3. test.fixme() - Marks the test as failing test case. Playwright does not run such cases.

4. test.only() - Playwright will run only those test cases which have been marked as test.only()

5. test.slow() - Marks the test as slow and triple the timout that you have given globally.

6. test.step() - Provide the title for the test step

7. test.describe() - Group the test cases and display the title of the describe inside the report

8. test.describe().configure()


*/

import {test, expect} from '@playwright/test'

test("Test1", async ()=>{
    console.log("Test1");
})

test.skip("Test2", async ()=>{
    console.log("Test2");
})

test.fail("Test3", async ()=>{
    console.log("Test3");
})

test.fixme("Test4", async ()=>{
    console.log("Test4");
})

test("Test5", async ({page})=>{
    // test.slow()
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.getByLabel("Username").fill("student")
    await expect(page.getByLabel("Username")).toHaveValue("student")
    await page.locator("#password").pressSequentially("Password123")
    await page.getByRole("button", {name:'Submit'}).click()
})