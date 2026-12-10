const{test,expect} = require('@playwright/test');

test('Verify registeration' ,async({page})=> // Assignment 1 npx playwright test tests/filename.js 
{
await page.goto('https://rahulshettyacademy.com/client');
await page.locator('.text-reset').click();
await page.locator("//input[@id='firstName']").fill('Khalid'); // xpath //tag[@attribut='value']
await page.locator("input[type='lastName']").fill('Hassan'); //CSS tag[attribute='value'] ,input[placeholder="Last Name"]
await page.getByPlaceholder('email@example.com').fill('abcd123456@nitdelhi.ac.in'); // getBy Placeholde
await page.getByPlaceholder ('enter your number').fill('9999999999'); 
await page.waitForSelector('[formcontrolname="occupation"]');// wait to load
await page.locator('[formcontrolname="occupation"]').selectOption({value:'3: Engineer'}); 
await page.locator('#userPassword').fill('Samsung@1234');
await page.getByPlaceholder('Confirm Passsword').fill('Samsung@1234');
await page.locator('[type=checkbox]').click();
await page.locator("input#login[name='login'][type='submit']").click();
console.log(await page.locator("//h1[@class='headcolor']").textContent());
expect(await page.locator("//h1[@class='headcolor']").textContent()).toBe("Account Created Successfully");
}
)
/*
test('Veryfy Login',async({page})=> // Assignment 1
{
await page.goto('https://rahulshettyacademy.com/client');
await page.locator('input#userEmail').fill('abcd123456@nitdelhi.ac.in');
await page.locator('input#userPassword').fill('Samsung@1234')
await page.locator("input#login[type='submit']").click();
console.log(await page.locator('.card-body b').first().textContent());
expect(await page.locator('.card-body b').first().textContent()).toBe("ZARA COAT 3");
}
)
*/