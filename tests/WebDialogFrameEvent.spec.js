import { test,expect } from "@playwright/test";
test("handling web Dialog ",async({page})=>
{    
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.pause();
    //await page.goto("http://google.com/");
    //await page.goBack();
    //await page.goForward();
    //expect(page.locator("#displayed-text")).toBeVisible();
    //await page.locator("#hide-textbox").click();
    //expect(page.locator("#displayed-text")).toBeHidden();
    //await page.locator("#show-textbox").click();
    //expect(page.locator("#displayed-text")).toBeVisible();
    //await page.locator("#confirmbtn").click();
    //page.on('dialog',dialog => dialog.accept());
    //page.on('dialog',dialog => dialog.dismiss());
    //await page.locator("#alertbtn").click();
  // await page.locator("#mousehover").hover();
   const frame=page.frameLocator("#courses-iframe");
   //await frame.locator(".new-navbar-highlighter").nth(0).click();
   await frame.locator("a[href*='lifetime-access']:visible").click();
   const msg= await frame.locator(".text h2").textContent();
   console.log(msg.split(" "));
   console.log(msg.split(" ")[1]);
  


}
)
