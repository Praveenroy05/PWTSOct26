// spec: test-plan/practice-test-login-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { PracticeTestSuccessPage } from '../../pages/PracticeTestSuccessPage'

const loginUrl = 'https://practicetestautomation.com/practice-test-login/'
const successUrl = 'https://practicetestautomation.com/logged-in-successfully/'

test.describe('Practice Test Login', () => {
  test('successful login with valid username and password', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    const successPage = new PracticeTestSuccessPage(page)

    await loginPage.open()
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible()
    await loginPage.enterCredentials('student', 'Password123')
    await expect(page.getByRole('textbox', { name: 'Username' })).toHaveValue('student')
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('Password123')
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('type', 'password')

    await loginPage.submit()

    await expect(page).toHaveURL(new RegExp('/logged-in-successfully/$'))
    await expect(successPage.successHeading).toBeVisible()
    await expect(successPage.successMessage).toBeVisible()
    await expect(successPage.logoutLink).toBeVisible()
  })

  test('logout returns to login page', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    const successPage = new PracticeTestSuccessPage(page)

    await loginPage.open()
    await loginPage.login('student', 'Password123')
    await successPage.logout()

    await expect(page).toHaveURL(loginUrl)
    await expect(page.getByRole('heading', { name: 'Test login' })).toBeVisible()
    await expect(successPage.logoutLink).toHaveCount(0)
  })

  test('invalid username with valid password', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    await loginPage.open()
    await loginPage.login('incorrectUser', 'Password123')

    await expect(page).toHaveURL(loginUrl)
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!')
    await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
  })

  test('valid username with invalid password', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    await loginPage.open()
    await loginPage.login('student', 'incorrectPassword')

    await expect(page).toHaveURL(loginUrl)
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!')
    await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
  })

  test('blank and whitespace credential variants', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)

    await loginPage.open()
    await loginPage.login('', '')
    await expect(loginPage.errorMessage).toHaveText(/Your (username|password) is invalid!/)

    await loginPage.open()
    await loginPage.login('', 'Password123')
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!')

    await loginPage.open()
    await loginPage.login('student', '')
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!')

    await loginPage.open()
    await loginPage.login('   ', '   ')
    await expect(loginPage.errorMessage).toHaveText(/Your (username|password) is invalid!/)
    await expect(page).not.toHaveURL(successUrl)
  })

  test('credentials are case sensitive and repeated failures remain rejected', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)

    await loginPage.open()
    await loginPage.login('Student', 'Password123')
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!')

    await loginPage.open()
    await loginPage.login('student', 'password123')
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!')

    await loginPage.open()
    await loginPage.login('incorrectUser', 'incorrectPassword')
    await expect(loginPage.errorMessage).toBeVisible()
    await loginPage.open()
    await loginPage.login('wrong', 'wrong')
    await expect(loginPage.errorMessage).toBeVisible()
    await expect(page).toHaveURL(loginUrl)
  })

  test('special characters and very long inputs are rejected safely', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)

    await loginPage.open()
    await loginPage.enterCredentials('<script>alert(1)</script>', 'Password123')
    await loginPage.submit()
    await expect(loginPage.errorMessage).toBeVisible()
    await expect(page.locator('script').filter({ hasText: 'alert(1)' })).toHaveCount(0)

    await loginPage.open()
    await loginPage.enterCredentials('x'.repeat(1000), 'y'.repeat(1000))
    await loginPage.submit()
    await expect(loginPage.errorMessage).toBeVisible()
    await expect(page).toHaveURL(loginUrl)
  })

  test('keyboard navigation and submit button activation', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    await loginPage.open()

    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    await page.getByRole('textbox', { name: 'Username' }).focus()
    await page.keyboard.type('student')
    await page.keyboard.press('Tab')
    await page.keyboard.type('Password123')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Submit' })).toBeFocused()
    await page.keyboard.press('Enter')

    await expect(page).toHaveURL(successUrl)
  })

  test('direct success URL is accessible and back navigation returns to the login page', async ({ page }) => {
    const successPage = new PracticeTestSuccessPage(page)

    await page.goto(successUrl)
    await expect(successPage.successHeading).toBeVisible()
    await expect(successPage.successMessage).toBeVisible()

    const loginPage = new PracticeTestLoginPage(page)
    await loginPage.open()
    await loginPage.login('student', 'Password123')
    await expect(page).toHaveURL(successUrl)

    await successPage.logout()
    await page.goBack()
    await page.goForward()

    await expect(page).toHaveURL(loginUrl)
  })

  test('refresh on success and responsive viewport behavior remain usable', async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    await loginPage.open()
    await loginPage.login('student', 'Password123')

    await page.reload()
    await expect(page).toHaveURL(successUrl)
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()

    await page.setViewportSize({ width: 390, height: 844 })
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()

    await page.goto(loginUrl)
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible()
  })
})
