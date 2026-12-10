import{test,expect} from '@playwright/test';

let webContext;
test.beforeAll(async({browser})=>
{
const context=await browser.newContext();
const page=await context.newPage();
await page.goto('https://rahulshettyacademy.com/client');
await page.locator('input#userEmail').fill('abcd123456@nitdelhi.ac.in');
await page.locator('input#userPassword').fill('Samsung@1234')
await page.locator("input#login[type='submit']").click();
await page.waitForLoadState('networkidle');
await context.storageState({path:'state.json'}); // state.json is created with data
webContext=await browser.newContext({storageState:'state.json'});
console.log("BeforeALL")
});
test("Verify first product name",async()=>
{
const page= await webContext.newPage()
await page.goto('https://rahulshettyacademy.com/client');
console.log(await page.locator('.card-body b').first().textContent());
expect(await page.locator('.card-body b').first().textContent()).toBe("ADIDAS ORIGINAL");
console.log("Actua Test 1")
}
);
test("Verify all product name",async()=>
{
const page= await webContext.newPage()
await page.goto('https://rahulshettyacademy.com/client');
await page.locator('.card-body').first().waitFor();
console.log(await page.locator('.card-body b').nth(1).textContent());
console.log("Actual Test 2");
}
);