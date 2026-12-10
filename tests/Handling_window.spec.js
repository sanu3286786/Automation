const{test,expect}=require('@playwright/test')
const baseURL='https://rahulshettyacademy.com/loginpagePractise';
test('Handling child window',async({browser})=>
{
    const context =await browser.newContext();
    const page= await context.newPage();
    await page.goto(baseURL);
    const doc=page.locator("[class='blinkingText'][target='_blank']");
    const [newPage]= await Promise.all(
    [context.waitForEvent('page'),
    doc.click()
    ])
    const text=await newPage.locator('p.red').textContent();
    console.log(text);
    const text2= text.split(" ");
    console.log(text2);
    console.log(text2[4]);
    console.log(text2[4].split("@")[1]);
    const userName=text2[4].split("@")[1].split(".")[0];
    console.log(userName);
    await page.locator('#username').fill(userName+"abcd");
    await newPage.locator("//a[text()='Courses']").nth(0).click();// open new link
    await newPage.locator("#heap_author-filter").click();// click on drop down
    //const selectedAuthor=await newPage.locator("#heap_author-filter").selectOption("Raymond");//not working 
   // await newPage.locator("#heap_author-filter .dropdown-option").nth(4).click() not working
   await newPage.locator("text='AdminUser'").click(); // Select the option by its display text
   //const selectedText = await selectedOption.evaluate(option => option.textContent);// not working
   const selectedOption = await newPage.locator('#heap_author-filter').textContent();
   console.log("Here is out put:"+selectedOption);  
   expect(selectedOption).toBe("AdminUser"); 
   const newPage2= await context.newPage()
   await newPage2.goto('https://en.wikipedia.org/wiki/Google');
   const paraText = await newPage2.locator("//div[@role='note' and contains(@class, 'hatnote')]").first().textContent();
   console.log(paraText);
   console.log(paraText.split('(')[0]);
   const textValue= await page.locator('#username').textContent();//not return input value
   const inputValue= await page.locator('#username').inputValue();//
   console.log("I HAVE INPUT:->"+textValue);
   console.log("I HAVE INPUT:->"+inputValue);
   //await page.pause();
}
)
