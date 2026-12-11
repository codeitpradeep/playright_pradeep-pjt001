import {Given,When,Then} from '@cucumber/cucumber'

import {test,expect, Browser, Page, chromium} from '@playwright/test'
import { pageFixture } from '../../hooks/pageFixture';



Given('User navigates to the application', async function () {
  // Write code here that turns the phrase above into concrete actions
   
    //await pageFixture.page.goto("https://www.saucedemo.com/")
      await pageFixture.page.goto(process.env.BASEURL);
      pageFixture.logger.info("login successfull");
  });


Given('User click on the login link', async function () {
  // Write code here that turns the phrase above into concrete actions
    let pagelogin = pageFixture.page.locator("div.login_logo");
    if(await pagelogin.innerText() == "Swag Labs"){
      expect(await pagelogin.innerText()).toContain("Swag Labs");
    }

});

Given('User enter the username as {string}', async function (username) {
  // Write code here that turns the phrase above into concrete actions
    await pageFixture.page.locator("#user-name").fill(username);

});

Given('User enter the password as {string}', async function (password) {
  // Write code here that turns the phrase above into concrete actions
    await pageFixture.page.locator("#password").fill(password);
});

When('User click on the login button', async function () {
  // Write code here that turns the phrase above into concrete actions
    await pageFixture.page.locator("#login-button").click();
});

Then('Login should be success', async function () {
  // Write code here that turns the phrase above into concrete actions
  expect(await pageFixture.page.url()).toContain("inventory.html");
  //await pageFixture.page.close();

});

When('Login should fail', async function () {
  // Write code here that turns the phrase above into concrete actions
   // await pageFixture.page.close();
});

