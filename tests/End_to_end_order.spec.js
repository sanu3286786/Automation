const{test,expect}=require('@playwright/test');
const baseUrl='https://rahulshettyacademy.com/client';

test('End to end order a product lecture',async({browser})=>
{ 
const context =await browser.newContext();   
const page=await context.newPage(); 
await page.goto(baseUrl);
await page.locator('#userEmail').fill('abcd123456@nitdelhi.ac.in');
await page.locator("#userPassword").fill('Samsung@1234');
await page.locator("input#login").click();
const home=await page.locator("button[routerlink='/dashboard/']").textContent();
console.log(home);
// Verify user logged in
expect(home.trim()).toBe("HOME"); // trim remove leading and trailing sapce
await page.locator("[class='card-body']").first().waitFor(); //wait for page load
const products= page.locator("[class='card-body']");
const count =await products.count()
console.log(count)
const productsTitels= await page.locator("[class='card-body'] b").allTextContents();
console.log(productsTitels)
//await page.pause();
for(let i=0;i<count;i++)
{
    let text =await products.nth(i).locator("b").textContent();
    console.log(text);
    if(text==="iphone 13 pro" || text==="ADIDAS ORIGINAL")
    { 
      //await products.nth(i).locator("button[class='btn w-10 rounded']").click(); 
      await products.nth(i).locator("text=Add To Cart").click(); // locate by text
    }
}
// Verify Products are added
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor()
const bool=await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();// by sudo class
expect(bool).toBeTruthy();
const cartProducts =await page.locator(".cart li h3").allTextContents();
console.log("all added product:"+cartProducts)
//Confirm user Details
await page.locator('text=Checkout').click();
// enter Card cvv, name Coupon
const fieldInput=["5656899764523129","123","AMIR HASSAN","rahulshettyacademy"];
await page.locator(".field input[type='text']").first().waitFor();
const fields =page.locator(".field input[type='text']");
for(let i=0;i<await fields.count();i++)
{
  await fields.nth(i).fill(fieldInput[i]);
}
// verify enter Card cvv, name Coupon
for(let i=0;i<await fields.count();i++)
{
  expect(await fields.nth(i).inputValue()).toBe(fieldInput[i]);
}
// verify that coupon applied
await page.locator("button[type='submit']").click();
await page.locator("text=Coupon Applied").waitFor();
const cpn_applied=await page.locator("p[class*='ng-star-inserted']").textContent();
console.log(cpn_applied);
expect(cpn_applied.includes("Applied"));
expect(cpn_applied).toBe("* Coupon Applied");
// select expiry date
await page.locator("select[class*='ddl']").first().selectOption({index:11});
await page.locator("select[class*='ddl']").last().selectOption("26");
await page.locator('.user__name input').first().fill("123abc@samsung.com");
const email=await page.locator('.user__name input').first().inputValue();
console.log(email);
expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
//select dropdown 
await page.locator("[placeholder*='Country']").pressSequentially("ind");
const dropdown=page.locator("[class*='ta-results']")
await dropdown.waitFor()
const dropdownCount =await page.locator("[class*='ta-results'] button").count();
for(let i=0;i<dropdownCount;i++)
{
  if((await dropdown.locator("button").nth(i).textContent()).trim()==="India")
  {
    await dropdown.locator("button").nth(i).click();
    break;
  }
}
console.log(await page.locator("[placeholder*='Country']").inputValue());
expect(await page.locator("[placeholder*='Country']").inputValue()).toBe("India");
await page.locator(".action__submit").click();
// verify order placed message
const msg=await page.locator('.hero-primary').textContent();
console.log("Order is placed see Msg here:"+msg);
expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
// print order id
const id=page.locator("label[class*='ng-star']")
const idCount=await page.locator("label[class*='ng-star']").count();
const orderId=[]
for(let i=0;i<idCount;i++)
{
    const idText=await id.nth(i).textContent();
    orderId[i]=idText.replace(/[^a-z0-9]/g,"");
}
console.log(orderId);
// check on order page
await page.locator("button[routerlink='/dashboard/myorders']").click();
await page.locator('tbody tr').first().waitFor();
const orders= page.locator('tbody tr')
for(let i=0;i<await orders.count();i++)
{
  const orderid= await orders.nth(i).locator("[scope='row']").textContent();
  if(orderId.includes(orderid))
  {
    await orders.nth(i).locator('.btn').first().click();
    console.log(await page.locator("[class='tagline']").textContent());
    console.log(await page.locator("[class*='col-text']").textContent());
  }
}






}

)


test('End to end order a product self',async({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto(baseUrl);
    await page.locator('#userEmail').fill('abcd123456@nitdelhi.ac.in');
    await page.locator('#userPassword').fill('Samsung@1234');
    await page.locator("input#login[type='submit']").click();
    await page.locator("[style='float: right;'][class='btn w-10 rounded']").nth(1).click();
    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.locator("//button[@class='btn btn-primary']").nth(1).click();
    await page.locator("//input[@type='text']").nth(0).fill("1234567890123456");
    await page.locator("//input[@type='text']").nth(4).fill("1234@nitdelhi.ac.in");
    await page.locator("//select[@class='input ddl']").nth(0).selectOption("10");
    await page.locator("//select[@class='input ddl']").nth(1).selectOption("26");
    await page.locator("//input[@type='text']").nth(1).fill("123");
    await page.locator("//input[@type='text']").nth(2).fill("Hassan Amir");
    await page.getByPlaceholder("Select Country").pressSequentially('ind');
    await page.locator("//i[@class='fa fa-search']").nth(1).click();  
    await page.locator("[name='coupon']").fill("rahulshettyacademy");
    await page.locator("[type=submit]").click();
    await page.locator("[class ='btnn action__submit ng-star-inserted']").click(); 
    await page.locator("label[routerlink='/dashboard/myorders']").click();
    await page.locator('tbody tr').first().waitFor(); // take some time to load so used it
    const count=await page.locator('tbody tr').count();
    console.log(count);
    for (let i=0;i<count;i++)
    {
      console.log(await page.locator("//tbody/tr").nth(i).locator('td').nth(1).textContent()); //chaining of locators
    }
    //tbody/tr
    console.log("PASS");
}
)