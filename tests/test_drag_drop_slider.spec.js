const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('LambdaTest Selenium Playground - Drag & Drop Slider', () => {
  test('Validate Drag & Drop Slider functionality', async ({ page }) => {
    // Step 1: Open LambdaTest Selenium Playground and click "Drag & Drop Sliders"
    await page.goto('https://www.lambdatest.com/selenium-playground');
    await page.click('text=Drag & Drop Sliders');
    
    // Step 2: Select the slider "Default value 15" and drag the bar to make it 95
    const slider = page.locator('input[value="15"]').nth(0);
    const rangeOutput = page.locator('#rangeSuccess');
    
    // Drag the slider to value 95
    await slider.fill('95');
    
    // Validate whether the range value shows 95
    await expect(rangeOutput).toHaveText('95');
  });
});
