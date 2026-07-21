import { test, expect } from '@playwright/test';

// video - 38 to 43(Timeouts and special locators)
// https://playwright.dev/docs/test-timeouts

test('Playwright Special locators', async ({ page }) => {
  
    // Timeout hirerarchy - 1. Global level(playwright.config.js),  2. Test level,  3. Action level
    // page.setDefaultTimeout(6000); // Set a default timeout of 60 seconds for all actions on this page
    test.setTimeout(60000); // Set a timeout of 60 seconds for this test
    const slowExpect = expect.configure({ timeout: 10000 });

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    // await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    // await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 5000});
    // await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    await page.getByRole("link",{name : "Shop"}).click();
    // await page.getByRole("link",{name : "Shop"}).click({timeout : 15000});
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

    await page.waitForTimeout(2000)
    //locator(css)


});