import{test,expect} from '@playwright/test';
const tileTitle='[Regression] SSCE_Bundle_Promotion-09-06-2026';
const headerTitle='[Regression] SSCE_Bundle_Promotion-09-06-2026';
const offerPageUrl='https://stg-promotions.my-samsung.com/uk/offers';
const categoryName='Mobile';
const searchProduct='Galaxy';
const selectProduct='Galaxy Core Advance-2025';
const selectWebShop='Web Shop 5';
const serialNumber='ABCD12345678912';
const imeiNumber='12345678901231234';
const eanNumber='8806085678385';
const productAmount='1000'
const invoiceNumber='Invoice';
const bonusCode='bonus-11';
const uploadFilePath='C:/Users/user/Desktop/Promotool/Proof of Purchase.png';
const userFirstName='Mohd';
const userLastName='Khalid Hassan';
const userEmail='moh.khalid@samsung.com'
const yearDOB='1996';
const monthDOB='8';
const dayDOB="10";
const houseNumber='14';
const addressLine1='Sindhauli';
const addressLine2='Shahjahanpur';
const city='Fier';
const postalCode='B91 2HP';
const country='GBR';
const mobileNumber='9999999999';
const contactNumber='8888888888';
const fiscalCode='RSSMRA74D22A001Q';
const romaniaCnp='1234567890123';
const openQuestionAns='Open Answer';
const questionOptions=['A','B','C','D'];

test.only('Verify Participation using offer page',async({page})=>
{
    await page.goto(offerPageUrl);
   await page.waitForTimeout(8000); // allow broken first render
   await page.reload({ waitUntil: 'domcontentloaded' }); // THIS is your manual fix
   await page.locator('.btn-ss').first().waitFor({ state: 'visible' });
   await page.locator('.btn-ss').first().click();


    await page.locator(`.categories span:has-text("${categoryName}")`).click();
const promotionBuyPage=page.locator(`//h4[text()='${tileTitle}']/following::a[contains(text(),'Learn More')][1]`);
while(!(await promotionBuyPage.isVisible()))
{
    await page.locator('a.mt-2').first().scrollIntoViewIfNeeded();
    await page.locator('a.mt-2').click();
}
await promotionBuyPage.click();
await page.locator('.btn-ss').waitFor();
await page.locator('.btn-ss').click();
await page.locator("[id='86678'][type=checkbox]").click();
//await page.locator("[id='checklist-register-button']").click();
//await page.locator('input#account').fill("moh.khalid@samsung.com");
//await page.locator("[data-log-id='next']").click();
//await page.locator('#password').fill("Promo3286@")
//await page.locator("[data-log-id='signin']").click()
await page.locator("#checklist-guest-button").click();
await page.locator("#purchase-p-nav-button").click();
await page.locator("//input[@id='p-product-search']").fill(searchProduct);
//await page.pause();

const product = page
  .locator('span.mdc-list-item__primary-text')
  .filter({ hasText: selectProduct });
  

await product.waitFor({ state: 'visible' });
await product.scrollIntoViewIfNeeded();
await product.click();
await page.locator('#date').click();
const date10 = page.locator('button.mat-calendar-body-cell', {
  hasText: '10'
});
// await date10.first().scrollIntoViewIfNeeded();
 await date10.first().click();
 await page.locator("input[id=no][type='radio']").click();
await page.locator('#webShopearch').click();
await page.getByRole('option', { name: selectWebShop }).click();
const NextButton=page.locator("[id='p-next-button']");
await NextButton.click();

await page.locator('#SerialNumber').click();
await page.locator("#SerialNumber").type(serialNumber);
await page.locator("#IMEI").click()
await page.locator("#IMEI").type(imeiNumber);

await page.locator("#EAN").fill(eanNumber);
await page.locator("#ProductAmount").fill(productAmount);
await page.locator("#InvoiceNumber").fill(invoiceNumber);
await page.locator("#BonusCode").fill(bonusCode);
console.log(await page.locator('#SerialNumber').inputValue());
console.log(await page.locator('#IMEI').inputValue());
console.log(await page.locator("#EAN").inputValue());
console.log(await page.locator("#ProductAmount").inputValue());
await page.locator('#pd-next-button').click();
await page.pause();
//await page.locator('#pd-next-button').filter({ visible: true }).click();
await page.locator('#pr-next-button').click();
// Click on media upload
//await page.locator('label.header-font').first().click();
//await page.locator('label.header-font').nth(1).click();
//await page.locator('label.header-font').nth(2).click();
// upload media
await page.locator('#uploadFile').nth(0).setInputFiles(uploadFilePath);
await page.locator('#uploadFile').nth(1).setInputFiles(uploadFilePath);
await page.locator('#uploadFile').nth(2).setInputFiles(uploadFilePath);
await page.locator('#u-next-button').click();
await page.locator('input#name').fill(userFirstName)
await page.locator('input#lastname').fill(userLastName)
await page.locator('input#email').fill(userEmail);
await page.locator('input#pi-dob-input').click();
await page.getByRole('button', { name: 'Choose month and year' }).click();
// Select DOB
while (!(await page.getByText(yearDOB, { exact: true }).isVisible())) {
    await page.locator('button[aria-label*="Previous 24 years"]').click();
}
await page.locator('.mat-calendar-body-cell-content', {hasText: yearDOB}).click();
//await page.getByText('JUl', { exact: true }).click();
await page.locator('button.mat-calendar-body-cell').nth(Number(monthDOB)-1).click();
await page.locator('.mat-calendar-body-cell').filter({hasText: dayDOB}).click();
// ENter Address manually 
await page.getByText('Enter Address Manually').click();

await page.locator('#housenumber').fill(houseNumber);
await page.locator('#addressLine1').fill(addressLine1);
await page.locator('#addressLine2').fill(addressLine2);
await page.locator('#city').fill(city);
await page.locator('#postalCode').fill(postalCode);
await page.locator('#country').selectOption({ value: country });

await page.getByPlaceholder('_participation.Mobile Number Placeholder').fill(mobileNumber);
await page.getByPlaceholder('_participation.Contact Number Placeholder').fill(contactNumber);
await page.locator('#italyFiscalCode').fill(fiscalCode);
await page.locator('#romaniaCnp').fill(romaniaCnp);
//await page.locator('#accountHolderName').fill('Khalid');
//await page.locator('#sortCocdeAndAccount').click();
//await page.locator('#sortCode').fill('124356');
//await page.locator('#bankAccountNumber').fill('12345678');
//await page.locator('#swiftBIC').fill('SWIFT BIC Code');
await page.locator('#pi-next-button').click();
await page.locator('textarea.question__textarea').fill(openQuestionAns);
await page.locator(`label:has-text('${questionOptions[2]}') input[type="radio"]`).check();
await page.locator(`input[type="checkbox"][value="${questionOptions[0]}"]`).check();
await page.locator(`input[type="checkbox"][value="${questionOptions[2]}"]`).check();
await page.locator('#checkbox2').click();
await page.locator('#q-next-label').click();




//Address lookup
//await page.getByPlaceholder('Search by typing in first line of address').fill("sp");





}
)