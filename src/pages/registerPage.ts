import {Page} from '@playwright/test'
import BaseFunctions from '../base/baseFunction';


export default class Registerpage{
    private base: BaseFunctions;
    constructor(private page: Page)
    {
        this.base = new BaseFunctions(page);
    }

    private Elements = {
        firstName : "//input[@id='customer.firstName']",
        lastName: "//input[@id='customer.lastName']",
        address : "//input[@id='customer.address.street']",
        city:"//input[@id='customer.address.city']",
        state:"//input[@id='customer.address.state']",
        zipcode:"//input[@id='customer.address.zipCode']",
        phno: "//input[@id='customer.phoneNumber']",
        ssn:"//input[@id='customer.ssn']",

        username:"//input[@id='customer.username']",
        password:"//input[@id='customer.password']",
        re_password:"#repeatedPassword[class='input']",
        registerbutton: ".button[value='Register']",
        logout: "//*[@id='leftPanel']/ul/li[8]/a"
    }
    async navigateTogesiterpage(){
        await this.base.goto(process.env.BASEURLPB)
    }

    async registeruser(firstName:string,lastName:string,
        address: string,city: string,state:string,zipcode: string,
        phno: string, snn: string,username:string,
        password: string
    ){
        await this.base.entertextpom("firstName", firstName);
        await this.base.entertext(this.Elements.lastName, lastName);
        await this.base.entertext(this.Elements.address, address);
        await this.base.entertext(this.Elements.city, city);
        await this.base.entertext(this.Elements.state, state);
        await this.base.entertext(this.Elements.zipcode, zipcode);
        await this.base.entertext(this.Elements.phno, phno);
        await this.base.entertext(this.Elements.ssn, snn);
        await this.base.entertext(this.Elements.username, username);
        await this.base.entertext(this.Elements.password, password);
        await this.base.entertext(this.Elements.re_password, password);

    }

    async clickregister(){
        await this.base.waitandclick(this.Elements.registerbutton);
        await this.base.waitandclick(this.Elements.logout);
    }

     async clicklogout(){
        await this.base.waitandclick(this.Elements.logout);
    }
}