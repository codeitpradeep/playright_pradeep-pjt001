import {Given,When,Then} from '@cucumber/cucumber'


import {test,expect, Browser, Page, chromium} from '@playwright/test'
import { pageFixture } from '../../hooks/pageFixture';



Given('User search for {string}', async function (string) {
  // Write code here that turns the phrase above into concrete actions
    try{
    const item = pageFixture.page.locator('[data-test="inventory-item-name"]', { hasText: `${string}` });
    await item.click();
    pageFixture.logger.info(`entering name ${string}`);

    }catch{
    pageFixture.logger.error("Not enter.....");
    }
});

Then('Click add cart button', async function () {
  // Write code here that turns the phrase above into concrete actions
    const item = pageFixture.page.locator("#add-to-cart");
    await item.click();
});

When('Products added view my cart {string}', async function (string) {
  // Write code here that turns the phrase above into concrete actions
  const item = pageFixture.page.locator("div.inventory_details_name.large_size");
  if(await item.innerText() === string){
    await pageFixture.page.locator("div.inventory_details_name.large_size").click();
  } 
});