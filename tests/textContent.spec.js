const{test,expect}=require('@playwright/test')
const baseURL='https://rahulshettyacademy.com/loginpagePractise';
test('TextContent and inputValue',async({browser})=>
{
    const context =await browser.newContext();
    const page= await context.newPage();
    page.goto(baseURL);
    await page.locator('#username').fill('Khalid Hassan');
    const  textContextMethod=await page.locator('#username').textContent();
    const  inputValueMethod=await page.locator('#username').inputValue();
    console.log("Using textContextMethod"+textContextMethod);// text rendered in dom. before the page has been loaded
    console.log("Using inputValueMethod: "+inputValueMethod);// reflecting any dynamic changes after the page has been loaded.
    }
)