import {expect, Page} from '@playwright/test'

export default class ViewAccdeatilpage{
    constructor(private page: Page){

    }
    
    private Elements = {
        viewdetails: "table#accountTable"
    }

    async veiwaccdetails(){
        const allinfo = await this.page.locator(this.Elements.viewdetails).allTextContents();
        console.log(allinfo);
    }

}