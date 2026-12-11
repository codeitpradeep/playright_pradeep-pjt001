import {Page} from '@playwright/test'
import BaseFunctions from '../base/baseFunction';
//import Assert from '../base/baseFunction';

export default class Loginpage{
    private base: BaseFunctions;
    //private assert: Assert;

    constructor(private page: Page)
    {
        this.base = new BaseFunctions(page);
        //this.base = new Assert(page);
    }    

    private Elements = {
        logintext : ".input[name='username']",
        passwordtext: ".input[name='password']",
        loginbutton: ".button[value='Log In']"
    }

    async enterusername(user: string){
        await this.page.locator(this.Elements.logintext).fill(user);
    }
    async enterpassword(password: string){
        await this.page.locator(this.Elements.passwordtext).fill(password);
    }

    async clickloginbutton(){
        //await this.page.locator(this.Elements.loginbutton).click();
        await this.base.assertEleEnable(this.Elements.loginbutton);
        await this.base.navigateTo(this.Elements.loginbutton);
    }

    async loginUser(user: string, password: string){
        await this.enterusername(user);
        await this.enterpassword(password);
        //await this.clickloginbutton();
    }

}