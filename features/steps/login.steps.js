const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const LoginPage = require('../../src/pages/LoginPage');

Given('I am on the login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

When('I login with username {string} and password {string}', async function (username, password) {
  await this.loginPage.login(username, password);
});

Then('I should see a secure area message', async function () {
  const msg = await this.loginPage.getFlashMessage();
  expect(msg).to.include('You logged into a secure area!');
});

Then('I should see an error message', async function () {
  const msg = await this.loginPage.getFlashMessage();
  expect(msg.length).to.be.greaterThan(0);
});
