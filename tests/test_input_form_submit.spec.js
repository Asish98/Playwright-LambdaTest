const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('LambdaTest Selenium Playground - Input Form Submit', () => {
  test('Validate Input Form Submit functionality', async ({ page }) => {
    // Step 1: Open LambdaTest Selenium Playground and click "Input Form Submit"
    await page.goto('https://www.lambdatest.com/selenium-playground');
    await page.click('text=Input Form Submit');
    
    // Step 2: Click "Submit" without filling in any information
    await page.click('//button[normalize-space()="Submit"]');
    
    // Step 3: Assert "Please fill out this field." error message
    const nameField = page.locator('input[name="name"]');
    const validationMessage = await nameField.evaluate(el => el.validationMessage);
    expect(validationMessage).toBe('Please fill out this field.');
    
    // Step 4: Fill in Name, Email, and other fields
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[placeholder="Email"]', 'john.doe@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.fill('input[name="company"]', 'LambdaTest');
    await page.fill('input[name="website"]', 'https://www.lambdatest.com');
    
    // Step 5: From the Country drop-down, select "United States" using the text property
    await page.selectOption('select[name="country"]', { label: 'United States' });
    
    // Step 6: Fill in all remaining fields and click "Submit"
    await page.fill('input[name="city"]', 'New York');
    await page.fill('input[name="address_line1"]', '123 Main Street');
    await page.fill('input[name="address_line2"]', 'Apt 4B');
    await page.fill('input[id="inputState"]', 'New York');
    await page.fill('input[name="zip"]', '10001');
    
    await page.click('//button[normalize-space()="Submit"]');
    
    // Step 7: Validate the success message
    const successMessage = page.locator('.success-msg');
    await expect(successMessage).toHaveText('Thanks for contacting us, we will get back to you shortly.');
  });
});
