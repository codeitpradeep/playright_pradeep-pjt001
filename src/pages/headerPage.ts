import {Page} from '@playwright/test'
import BaseFunctions from '../base/baseFunction';

export default class Headrepage{
    private base: BaseFunctions;
    constructor(private page: Page)
    {
        this.base = new BaseFunctions(page);
    }
    private headerPageElements = {
        customview: "//h2['Customer Login']",
        registerlink: "//a[contains(text(),'Register')]"
    }

    async checkcustomview(headinglogin: string){
        const textcon = await this.page.locator(this.headerPageElements.customview).innerText();
        if (textcon == headinglogin){
            console.log(textcon);
        }
        console.log(textcon);
        //expect()
    }

    
}