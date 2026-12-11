import {Given,When,Then} from '@cucumber/cucumber';
import { pageFixture } from '../../hooks/pageFixture';
import * as data from "../../../utils/testdata/registerUser.json" //utils\testdata\registerUser.json
import Registerpage from '../../pages/registerPage';
import Loginpage from '../../pages/loginPage';
import { readExcel } from '../../helper/util/readExcel';

let register : Registerpage
let loginpage : Loginpage
interface datas{
  Username : any,
  Password : any
}
let testData : any[] 

Given('User navigates to the application PB', async function () {
  // Write code here that turns the phrase above into concrete actions
testData = readExcel('C://D//plywrt_js_tyscrpt//bbd_1//utils//testdata//Userdetails.xlsx', 'logindetails') as datas[];
register = new Registerpage(pageFixture.page);
loginpage = new Loginpage(pageFixture.page);
await register.navigateTogesiterpage();
});

Given('User enter the Register details', async function () {
  // Write code here that turns the phrase above into concrete actions
  await register.registeruser(data.firstName,data.lastName,
            data.address,data.city,data.state,data.zipcode,data.phno,data.ssn,
            testData[0].Username,data.password
        );
});

Then('Click register button PB', async function () {
  // Write code here that turns the phrase above into concrete actions
await register.clickregister();
});

When('User click on the login button PB', async function () {
  // Write code here that turns the phrase above into concrete actions
await register.clicklogout();
});

When('User enter user details {string} {string}', async function (string, string2) {
  // Write code here that turns the phrase above into concrete actions
await loginpage.loginUser(data.username,data.password);
});

Then('Click login button', async function () {
  // Write code here that turns the phrase above into concrete actions
await loginpage.clickloginbutton();
});