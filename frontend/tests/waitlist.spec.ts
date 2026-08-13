import {test, expect} from '@playwright/test'

test('User can successfully join the waitlist', async({ page }) => {
    await page.goto('http://localhost:5173')

    await page.selectOption('select', {index:1})

    const randomEmail=`preorder_${Date.now()}@samsung.com`
    await page.fill('input[type="email"]', randomEmail)

    await page.click('button[type="submit"]')

    const successMessage=page.locator('.message')
    await expect(successMessage).toHaveText('Successfully joined the waitlist!')
})