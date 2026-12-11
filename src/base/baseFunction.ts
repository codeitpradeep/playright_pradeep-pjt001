import {Page,expect} from "@playwright/test"
import { Loginpagepom } from "../pageobjectmodel/loginpagepom";
import { CoreBasefuntion } from "../base/CoreBasefuntion"

//import * as data from "../utils/testdata/registerUser.json"

export default class BaseFunctions extends Loginpagepom implements CoreBasefuntion{

    //private elementPOM : Loginpagepom;

    constructor(private page:Page) {
        super();
    }
    

    async goto(url: string){
        await this.page.goto(url);
    }

    async waitandclick(locator: string){
        await this.page.locator(locator).click();
    }

    async navigateTo(locator: string){
        await Promise.all([
            this.page.locator(locator).click()
        ])
    }

    async entertext(locator: string,text: string){
        await this.page.locator(locator).fill(text);
    }
    
    async entertextpoms(locator: string, text: string): Promise<void> {
        return await this.page.locator(this.getpagelocator(locator)).fill(text);
    }
    async entertextpom(locator: string, text: string): Promise<void> {
        return await this.page.locator(this.getpagelocator(locator)).fill(text);
    }

    async assertTitle(title: string){
        await expect(this.page).toHaveTitle(title);
    }

    async assertEleEnable(locator: string){
        await expect(this.page.locator(locator)).toBeEnabled();
    }

    async assertgetText(text: string,locator: string){
        await expect(this.page.locator(locator)).toContainText(text);
    }

}