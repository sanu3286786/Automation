import {test,expect} from '@playwright/test';
test("calendar validation",async({page})=>
{
    const yr="2032";
    const month="10"
    //const month="June";
    const day="15";
    const expdate=[month,day,yr]
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    let i=0;
    while(true)
    {
        i++;
        //page.locator('.react-calendar__viewContainer').waitFor();
        let range=await page.locator(".react-calendar__navigation__label__labelText").textContent();
        let cyr=range.split(" ");
        if(Number(yr)<Number(cyr[0]))
        {
           await page.locator(".react-calendar__navigation__prev-button").click();
        }
       else if(Number(yr)>Number(cyr[2]))
        {
           await page.locator('.react-calendar__navigation__next-button').click();
        }
        else
        {
         await page.locator('.react-calendar__viewContainer').getByText(yr).click();
         //console.log(i);
         break;
        }
    }
//await page.getByText(month).click();// if month in June like that
await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click();// working fine if month is as "10"
//await page.locator(".react-calendar__year-view__months").getByText(month).click();
//await page.locator("[class*='react-calendar__tile']:not([class*='react-calendar__month-view__days__day--neighboringMonth'])").nth(Number(day)-1).click();//fine
await page.locator("[class*='react-calendar__tile']:not([class*='react-calendar__month-view__days__day--neighboringMonth'])").getByText(day).click();
const date =await page.locator("[class='react-date-picker__inputGroup'] input").first().getAttribute("value");
console.log(date);
const date1=date.split("-");
console.log(date1);
expect(date1[0]).toBe(yr);
expect(date1[1]).toBe(month);
expect(date1[2]).toBe(day);
const date2=page.locator(".react-date-picker__inputGroup__input")
for(let i=0;i<expdate.length;i++)
{
    console.log(await date2.nth(i).inputValue());
    expect(await date2.nth(i).inputValue()).toEqual(expdate[i]);
}


}
)