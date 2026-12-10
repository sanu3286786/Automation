import{test,expect,request} from "@playwright/test";
import { ApiUtils } from "../utils/ApiUtils";
const loginPayload={userEmail: "abcd123456@nitdelhi.ac.in", userPassword: "Samsung@1234"};
const orderPayload={orders: [{country: "Pakistan", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response;

test.beforeAll('Loging and creating order using API Testing for Extracting token',async()=>
{ 
   const apiContext=await request.newContext();
   const apiUtils=new ApiUtils(apiContext,loginPayload);
   response=await apiUtils.createOrder(orderPayload);
   
});
test('verify Price of all product',async({page})=>
{  
    await page.addInitScript(value=> {window.localStorage.setItem('token',value)} , response.token);  
    await page.pause();
    await page.goto("https://rahulshettyacademy.com/client");
    const product= page.locator('.card-body');
    const allPrice=await product.locator('.text-muted').allTextContents();  
    console.log(allPrice);  
}
);
test('Verify created order is visible at orders page',async({page})=>
{ 
  await page.addInitScript(value=> {window.localStorage.setItem('token',value)} , response.token);  
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator('button[routerlink*=orders]').click();
  await page.locator('tbody').waitFor();
  const rows= page.locator('tbody tr');
  for(let i=0;i<await rows.count();i++)
  {
    const rowOrderId = await rows.nth(i).locator('th').textContent();
    if(response.orderId===rowOrderId)
    {
        console.log('created order is visible Now Break');
        console.log(rowOrderId);
         console.log(response.orderId);
    }
    
  }
}
);
