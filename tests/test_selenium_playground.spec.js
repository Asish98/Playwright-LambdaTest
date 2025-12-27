const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('LambdaTest Selenium Playground - Simple Form Demo', () => {
  test('Validate Simple Form Demo message functionality', async ({ page }) => {
    // Step 1: Open LambdaTest Selenium Playground
    await page.goto('https://www.lambdatest.com/selenium-playground');
    
    // Step 2: Click "Simple Form Demo"
    await page.click('text=Simple Form Demo');
    
    
    // Step 3: Validate that the URL contains "simple-form-demo"
    await expect(page).toHaveURL(/simple-form-demo/);
    
    // Step 4: Create a variable for a string value
    const messageText = 'Welcome to LambdaTest';
    
    // Step 5: Use this variable to enter values in the "Enter Message" text box
    await page.fill('#user-message', messageText);
    
    // Step 6: Click "Get Checked Value"
    await page.click('#showInput');
    
    // Step 7: Validate whether the same text message is displayed in the right-hand panel
    const displayedMessage = await page.locator('#message').textContent();
    expect(displayedMessage).toBe(messageText);
  });
});
