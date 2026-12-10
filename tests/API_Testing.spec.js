import {test,request,expect} from '@playwright/test';

const payLoad={ userEmail: "abcd123456@nitdelhi.ac.in",userPassword: "Samsung@1234"};


test("Login using API",async()=>
{
const apiContext=await request.newContext();
const APIresponse=await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {data:payLoad});
expect(APIresponse.ok()).toBeTruthy();
expect(APIresponse.status()).toBe(200);
console.log(APIresponse.status(),APIresponse.ok(),APIresponse.statusText());
const jsonResponse=await APIresponse.json();
console.log(jsonResponse.token+"\n");
console.log(jsonResponse.userId+"\n");
console.log(jsonResponse.message);
});
