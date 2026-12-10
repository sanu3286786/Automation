const{test,expect}=require('@playwright/test');
const baseURL='https://rahulshettyacademy.com/loginpagePractise';
// run in debug mode: npx playwright test tests/Inspector_Trace_Codegen.spec.js --debug
// codegen: npx playwright codegen https://rahulshettyacademy.com/loginpagePractise 
// upload trace zip https://trace.playwright.dev/ 

test('Inspector tool',async({browser})=>
{
 const context=await browser.newContext();
 const page = await context.newPage();
 await page.goto(baseURL);
 await page.locator('#username').fill("Rifat Shama");
 await page.locator('#password').fill("Rifat Shama");
 console.log("Pass");
  
}
)