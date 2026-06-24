const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const playwright = require('playwright');

// Increase default step timeout to 60 seconds to allow browser startup
setDefaultTimeout(60 * 1000);

Before(async function () {
  // Use HEADLESS env var: set to 'false' to run headed for debugging
  // const headless = process.env.HEADLESS === 'false' ? false : true;
  this.browser = await playwright.chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function () {
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
});
