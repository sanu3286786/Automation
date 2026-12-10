class LoginPage
{
    constructor(page)
    { 
        this.page=page;
        this.username= page.locator('input#userEmail');
        this.password=page.locator('input#userPassword');
        this.submit= page.locator("input#login[type='submit']");
        this.products= page.locator('.card-body b');
        
    }
    async goToLoginPage(url)
    {
      await this.page.goto(url);
    }
    async login(loginData)
    {
        await this.username.fill(loginData.email);
        await this.password.fill(loginData.password);
        await this.submit.click()
    }
    async getFirstProductName()
    {
       const firstProduct=await this.products.first().textContent();
       console.log(firstProduct);
       return firstProduct;
    }
}
module.exports={LoginPage};