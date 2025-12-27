const { devices } = require('@playwright/test')

// Playwright config to run tests on LambdaTest platform and local
const config = {
  testDir: 'tests',
  testMatch: '**/*.spec.js',
  timeout: 120000,
  use: {
    viewport: null
  },
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list']
  ],
  projects: [
    {
      name: 'chrome:latest@lambdatest',
      use: {
        viewport: { width: 1280, height: 720 }
      }
    },
  /*  {
      name: 'MicrosoftEdge:latest@lambdatest',
      use: {
        viewport: { width: 1280, height: 720 }
      }
    }*/
  ]
}

module.exports = config
