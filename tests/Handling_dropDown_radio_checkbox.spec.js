const{test,expect}= require('@playwright/test');
const URL='https://rahulshettyacademy.com/loginpagePractise';

test('Handling Dropdown and chekcbox',async({page})=>
{
    await page.goto(URL);
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('learning');

    //***radio button***
    await page.locator("//input[@type='radio' and @value='user']").click();
    expect(page.locator("//input[@type='radio' and @value='user']")).toBeChecked();// pass if checked else fail
    console.log(await page.locator("//input[@type='radio' and @value='user']").isChecked());// return tru if check or false
    
    //*** dropdown***
    //await page.locator('select.form-control').selectOption("consult"); //by value attribute
    //await page.locator('select.form-control').selectOption("Consultant"); // By visible text
   await page.locator('select.form-control').selectOption({index:1}); // by index start from  0
    // Step 2: Assert if an option is selected
    const isSelected = await page.locator('select.form-control option:checked').count() > 0;
    expect(isSelected).toBe(true);
    // Step 3: Validate selected option text
    const selectedOption = page.locator('select.form-control option:checked');
    const selectedText = await selectedOption.evaluate(option => option.textContent);
    console.log(selectedText);
    expect(selectedText).toEqual('Teacher'); // Replace with the expected option text

    //***checkbox***
    await page.locator('#okayBtn').click();
    await page.locator('#terms').click();
    expect(page.locator('#terms')).toBeChecked();// assert if checked
    await page.locator('#terms').uncheck();
    expect(await page.locator('#terms').isChecked()).toBeFalsy(); // assert if uncheck
    //await page.pause();
    await expect(await page.locator("[href*='documents']")).toHaveAttribute("class","blinkingText");
}
)