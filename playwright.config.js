// @ts-check
const { devices } = require('@playwright/test');

const config = {
  testDir: './tests',
  retries :0,
  
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,

  expect: {
    timeout: 5000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    // browserName : 'webkit',            // Runs in safari browser
    // browserName : 'firefox',
    browserName : 'chromium',
    headless : true,
    viewport : null,
    launchOptions : {
      args : ['--start-maximized'],
    },
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    screenshot : 'on',
    trace : 'retain-on-failure',//off,on
    // trace : 'on',//off,on
  },


};

module.exports = config;
