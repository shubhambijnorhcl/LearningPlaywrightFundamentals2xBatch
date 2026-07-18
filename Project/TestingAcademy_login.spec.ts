import { test, chromium, expect } from '@playwright/test';
test("The testing Academy test cases", async ({ page }) => {

    const url = await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');
    const username = page.getByRole('textbox', { name: 'email' });
    const password = page.getByRole('textbox', { name: 'password' });
    const remember_me = page.getByRole('checkbox', { name: 'remember' });
    const loginButton = page.getByText('Login to Practice Account');
    await username.fill('standard_user@testingacademy.com');
    await password.fill('tta_secret');
    await remember_me.click();
    await loginButton.click();

    await expect(page).toHaveURL('https://app.thetestingacademy.com/playwright/multiple_element_filter?email=standard_user%40testingacademy.com&password=tta_secret&remember=yes#login-success');


}
);