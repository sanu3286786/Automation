const{test,expect} = require('@playwright/test');


test('Verify registeration' ,async({page})=> // Assignment 1 npx playwright test tests/filename.js 
{
for (let i=1;i<4;i++)
{
await page.goto('https://www.youtube.com/shorts/ADIOSFVq_CA?si=M27-uASDHQKY_nQi');
await page.waitForTimeout(10000);
await page.goto('https://youtube.com/shorts/2PEGqaLqICk?feature=shared')
await page.waitForTimeout(10000);
await page.goto('https://youtube.com/shorts/m1zk1fD-wIw?si=IcgYpq3fU8_WqAWC')
await page.waitForTimeout(10000);
}

}
)
