import {test,expect} from'@playwright/test'
for(let i=1;i<=2;i++){
test(`getByLabel locator ${i}`,async({page})=>
{
    // getByLabel work with radio button, checkbox & dropdown
  //  await page.goto('https://rahulshettyacademy.com/angularpractice/');
   
await page.goto('https://stg-promotions.my-samsung.com/uk/offers');

await page.waitForTimeout(8000); // allow broken first render

await page.reload({ waitUntil: 'domcontentloaded' }); // THIS is your manual fix

//await page.waitForTimeout(3000); // allow Angular to stabilize

const btn = page.locator('.btn-ss').first();

await btn.waitFor({ state: 'visible' });
await btn.click();


// simulate real user pause (very important for your app)

   // await page.pause();
//await page.getByLabel("Check me out if you Love IceCreams!").click(); // we can use check or click
    //await page.getByLabel("Student").check(); // we can use check or click
  //  await page.getByLabel("Gender").selectOption("Female"); //if options are in select tab then selectOption will work
   // await page.getByPlaceholder("Password").fill("Samsung@1234");
  //  await page.locator("[name='email']").fill('abcd123456@nitdelhi.ac.in');
   // await page.locator("[class*='form-control'][name='name']").fill('Hassan');
      // await page.getByRole("button",{name:'submit'}).click();
  //  expect(await page.getByText("Success! The Form has been submitted successfully!.").isVisible()).toBeTruthy();
//await page.getByRole("link",{name:'Shop'}).click();
   // await page.locator("app-card[class*='col-lg-3']").filter({hasText:"Nokia Edge"}).getByRole("button").click();
}
)
}