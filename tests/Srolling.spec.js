import {test,request,expect} from '@playwright/test';
test('scorll page',async({page})=>
{
 await page.goto("https://commitquality.com/");
 await page.locator(".add-product-button").scrollIntoViewIfNeeded(); 
 await page.locator(".add-product-button").click();
  
}
)

