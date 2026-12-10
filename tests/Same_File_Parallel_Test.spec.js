const{test,expect} = require('@playwright/test');
const { equal } = require('node:assert');
const { assert } = require('node:console');
const { errorMonitor } = require('node:events');
const { register } = require('node:module');
const { title } = require('node:process');
const URL='https://rahulshettyacademy.com/loginpagePractise';

test.describe.configure({mode:'parallel'})
test('verify Title of page', async({ page }) =>
    {
     await page.goto('https://google.com/');
     //const title=await page.title();
     //console.log(title);
     //await expect(page).toHaveTitle('Google');
     expect(await page.title()).toBe("Google");
    });
test('Verify Login page title',async({page})=>
{
   await page.goto(URL);
   console.log(await page.title());
   await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
});
test('Verify error message when enter incorrect Credential',async({page})=>
{
 const userName=page.locator('#username');
 const Password = page.locator('#password');
 const Sign_in= page.locator("[value= 'Sign In']");

 await page.goto(URL);
 await userName.fill('rahulshetty');
 await Password.fill('Learning@830$3mK2');
 await Sign_in.click(); 
 const error = await page.locator(" [style*='block']").textContent() 
 console.log(error);
expect( await page.locator(" [style*='block']").textContent()).toBe("Incorrect username/password.");
}
)
test("Verify user is able to loging using correct credential & extracting data from page",async({page})=>
{
const userName=page.locator('#username');
 const Password = page.locator('#password');
 const Sign_in= page.locator("[value= 'Sign In']");

 await page.goto(URL);
 await userName.fill('rahulshettyacademy');
 await Password.fill('Learning@830$3mK2');
 await Sign_in.click(); 
 //--------------------Getting some of price of product------------
 //const productPrices = await page.locator('.card-body h5').allTextContents();
//const numericPrices = productPrices.map(price => parseFloat(price.replace(/[^0-9.-]+/g,"")));
//const totalSum = numericPrices.reduce((acc, price) => acc + price, 0);
//console.log("Total Sum of Products:", totalSum);

//---------------- getting name of product available ---------------
//expect (await page.locator('.card-title a').first().textContent()).toBe("iphone X"); // very if first product is "iPhone X"
//console.log(await page.locator('.card-title a').nth(1).textContent()); 
//console.log(await page.locator('.card-title a').nth(2).textContent()); 
//console.log(await page.locator('.card-title a').last().textContent());

// ---------------Getting sum of Product amount Product----------------- 
//const p1=await page.locator('.card-body h5 ').first().textContent(); // find price 
//const p2=await page.locator('.card-body h5 ').nth(1).textContent();  
//const p3=await page.locator('.card-body h5 ').nth(2).textContent();  
//const p4=await page.locator('.card-body h5 ').last().textContent();  
//const p11 = p1.replace(/[^0-9.-]+/g, ""); // Regular expression to conver $24.99 to 24.99
//const p22 = p2.replace(/[^0-9.-]+/g, "");
//const p33 = p3.replace(/[^0-9.-]+/g, "");
//const p44 = p4.replace(/[^0-9.-]+/g, "");
//console.log(p11+"\n"+p2+"\n"+p3+"\n"+p4);
//console.log("\n"+p11+"\n"+p22+"\n"+p33+"\n"+p44);
//const sum =parseFloat(p11)+parseFloat(p22)+parseFloat(p33)+parseFloat(p44); // conver String to float
//console.log(sum.toFixed(4)); // log up to 4 decimal point 99.96 to 99.9600

// ----------------------Getting count of product ---------------------------------
await page.waitForSelector('img.card-img-top'); // gives 0 inplace of 4 when not added this so for multiple element use this line
const img_locators= page.locator('img.card-img-top');  
console.log(await img_locators.count());

//--------------------Getting Product description from webpage------------------------------------

//console.log(await page.locator('p.card-text').first().textContent());
console.log(await page.locator('p.card-text').last().textContent());
})
test('Getting array of webelement and apply operation',async({page})=>
{
  const userName=page.locator('#username');
 const Password = page.locator('#password');
 const Sign_in= page.locator("[value= 'Sign In']");
 await page.goto(URL);
 await userName.fill('rahulshettyacademy');
 await Password.fill('Learning@830$3mK2');
 await Sign_in.click(); 
 //await page.waitForSelector('img.card-img-top'); // for load all elements
 //await page.waitForLoadState('networkidle'); sometime work some time not
 await page.locator('.card-title a').first().waitFor();
 const all_title=await page.locator('.card-title a').allTextContents()
 console.log(all_title); // return empty array not wait but textContens() wait until load.
})

