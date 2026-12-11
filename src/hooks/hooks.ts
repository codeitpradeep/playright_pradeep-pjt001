import {BeforeAll, AfterAll,Before,After, AfterStep, Status} from '@cucumber/cucumber'
import { Browser, BrowserContext, Page, chromium, firefox } from '@playwright/test';
import { pageFixture } from './pageFixture';
import { invokeBowser } from '../helper/browers/browsermanager';
import { getEnv } from '../helper/env/env';
import { createLogger } from 'winston';
import { options } from '../helper/util/logger';

let browser : Browser;
let context : BrowserContext;
//let page: Page;

BeforeAll(async function () {
    //browser= await chromium.launch({headless: false});
    getEnv();
    const launchedBrowser = await invokeBowser();
    if (!launchedBrowser) {
        throw new Error('Failed to launch browser');
    }
    browser = launchedBrowser;
});

Before(async function ({ pickle }) {
    const scenarioName = pickle.name+pickle.id;
    context = await browser.newContext();
    const page = await browser.newPage();
    pageFixture.page = page;
    pageFixture.logger = createLogger(options(scenarioName));
});

After(async function ({pickle,result})  {

    console.log(result?.status);    
    if(result?.status == Status.FAILED){
        const img = await pageFixture.page.screenshot({path: `./test-res/screenshot/${pickle.name}.png`});
        await this.attach(img, "image/png");
    }
    await pageFixture.page.close();
    await context.close();
});

AfterStep(async function ({pickle,result})  {
    if(result?.status == Status.FAILED){
        const img = await pageFixture.page.screenshot({path: `./test-res/screenshot/${pickle.name}.png`});
        await this.attach(img, "image/png");
    }
});

AfterAll(async function () {
    await browser.close(); 
    pageFixture.logger.close();
});