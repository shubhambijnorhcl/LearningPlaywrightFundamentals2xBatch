import { test, expect, type Locator } from '@playwright/test'

const url = 'https://www.flipkart.com/search';

test.describe('SVG test case', () => {

    test.beforeEach(async ({ page }) => {

        console.log("Ttest url");
        await page.goto(url);

    })

    test('#testcase1 ', async ({ page }) => {

        //await page.locator("//span[contains(@class,'b3wTlE')]").click();

        await page.locator("input[name='q']").fill("macmini");
        await page.waitForTimeout(5000);
        const svgElements: Locator = page.locator('svg');
        await svgElements.first().click();
        await page.waitForTimeout(5000);
        const svgResults = page.locator("//div[contains(@data-id,'CPU') or contains(@data-id,'MPC') or contains(@data-id,'COM')]");
        const count = await svgResults.count();
        console.log("Count: " + count);

        for (let i = 0; i < count; i++) {
            const title = await svgResults.nth(i).textContent();
            console.log(title);
        }

        const rate = page.locator("//a[contains(@class,'fb4uj3')]");

        const rateCount = await rate.count();

        const numericPrices: number[] = [];

        for (let j = 0; j < rateCount; j++) {
            const rateTitle = await rate.nth(j).textContent();
            console.log(rateTitle);

            // Remove everything except digits, then convert to number
            const cleaned = rateTitle ? rateTitle.replace(/[^0-9]/g, '') : '';
            const price = parseInt(cleaned);
            if (!isNaN(price)) {
                numericPrices.push(price);
            }
        }

        // Find the smallest number in the array
        if (numericPrices.length === 0) {
            console.log('No prices found');
        } else {
            let minPrice = numericPrices[0];
            for (let k = 1; k < numericPrices.length; k++) {
                if (numericPrices[k] < minPrice) {
                    minPrice = numericPrices[k];
                }
            }
            console.log(`Minimum price: Rs. ${minPrice}`);
        }




    })
})