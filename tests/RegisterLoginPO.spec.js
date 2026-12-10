const{test,expect} = require('@playwright/test');
const {RegisterPage}=require('../pageobject/RegisterPage'); //  import { ApiUtils } from "../utils/ApiUtils";
const { LoginPage } = require('../pageobject/LoginPage');
const {registerData,loginData}=require("../testdata/RegisterLoginPOData");//js object
const loginJson=JSON.parse(JSON.stringify(require('../testdata/LoginData.json')));//json object
const registerUrl='https://rahulshettyacademy.com/client';
const{custometest}=require('../fixture/testFixture')

registerData.forEach((registerData)=>{
test(`Verify registeration ${registerData.email}`, async({page})=> 
{
await page.goto(registerUrl);
const registerPage=new RegisterPage(page);
const result=await registerPage.createAccount(registerData);
console.log(result.status,result.message);

});

});



loginJson.forEach((loginJson)=>{
test(`Veryfy Login ${loginJson.email}`, async({page})=> 
{
  const loginPage=new LoginPage(page);
  await loginPage.goToLoginPage(registerUrl);
  await loginPage.login(loginJson);
  const firstProduct=await loginPage.getFirstProductName()
  console.log(firstProduct);
  expect(firstProduct).toBe("ADIDAS ORIGINAL");
}
);
});


custometest(`Veryfy Login `, async({page,testDataForLogin})=> 
{
  const loginPage=new LoginPage(page);
  await loginPage.goToLoginPage(registerUrl);
  await loginPage.login(testDataForLogin);
  const firstProduct=await loginPage.getFirstProductName()
  console.log(firstProduct);
  expect(firstProduct).toBe("ADIDAS ORIGINAL");
})

