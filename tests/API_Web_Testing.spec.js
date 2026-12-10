import{test,expect,request} from "@playwright/test";
const baseUrl='https://rahulshettyacademy.com/client';
const loginAPI="https://rahulshettyacademy.com/api/ecom/auth/login";
const orderAPI="https://rahulshettyacademy.com/api/ecom/order/create-order";
const payLoad={userEmail: "abcd123456@nitdelhi.ac.in", userPassword: "Samsung@1234"};
const orderPayload={orders: [{country: "Pakistan", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let tkn;
let orderId;

test.beforeAll('Loging and creating order using API Testing for Extracting token',async()=>
{
   const apiContext=await request.newContext();
   const logiResponse=await apiContext.post(loginAPI,{data:payLoad});
   const jsonRes=await logiResponse.json();
   tkn=jsonRes.token;
   //console.log(tkn);
   
   const orderResponse=await apiContext.post(orderAPI,
    {
    data:orderPayload,
    headers:{
         'authorization':tkn,
         'Content-Type' :'application/json'
        }
    });
   const orderResponseJson=await orderResponse.json();
   orderId=orderResponseJson.orders[0];
  // console.log(orderId);

  // console.log(orderResponseJson.orders[0],orderResponseJson.productOrderId,orderResponseJson.message);
}
);

test.beforeEach("Set token in browser so no need to login",async({page})=>
{
    await page.addInitScript(value=> {window.localStorage.setItem('token',value)} ,  tkn);  
}
);
test('count how many Product are there',async({page})=>
{
   //await page.addInitScript(value=> {window.localStorage.setItem('token',value)} ,  tkn); we can add here also
    await page.goto(baseUrl)
   const pCount= await page.locator('.card-body').count();
   console.log(pCount);

    
}
);
test('verify Price of all product',async({page})=>
{
    await page.goto(baseUrl)
    const product= page.locator('.card-body');
    const allPrice=await product.locator('.text-muted').allTextContents();  
    console.log(allPrice);  
}
)
test('Verify created order is visible at orders page',async({page})=>
{
  await page.goto(baseUrl);
  await page.locator('button[routerlink*=orders]').click();
  await page.locator('tbody').waitFor();
  const rows= page.locator('tbody tr');
  for(let i=0;i<await rows.count();i++)
  {
    const rowOrderId = await rows.nth(i).locator('th').textContent();
    if(orderId===rowOrderId)
    {
        console.log('created order is visible Now Break');
        console.log(rowOrderId);
         console.log(orderId);
    }
    
  }
}
)
