class RegisterPage {
    constructor(page) {
        this.page = page;
        this.registerHereButton = page.locator('.text-reset');
        this.firstNameField = page.locator("//input[@id='firstName']");
        this.lastNameField = page.locator("input[type='lastName']");
        this.emailField = page.getByPlaceholder('email@example.com');
        this.mobileNumberField = page.getByPlaceholder('enter your number');
        this.occupationField = page.locator('[formcontrolname="occupation"]');
        this.gender = page.locator("[type='radio'][value='Female']");
        this.userPasswordFiled = page.locator('#userPassword');
        this.confirmPasswordField = page.getByPlaceholder('Confirm Passsword');
        this.checkBox = page.locator('[type=checkbox]');
        this.submitButton = page.locator("input#login[name='login'][type='submit']")
        this.textAfterRegister = page.locator("//h1[@class='headcolor']");
        this.toastContainer = page.locator('#toast-container');
    }
    async createAccount(registerData) {
        await this.registerHereButton.click();
        await this.firstNameField.fill(registerData.fName);
        await this.lastNameField.fill(registerData.lName);
        await this.emailField.fill(registerData.email);
        await this.mobileNumberField.fill(registerData.mobile);
        await this.page.waitForSelector('[formcontrolname="occupation"]');
        await this.occupationField.selectOption(registerData.option);
        await this.gender.click();
        await this.userPasswordFiled.fill(registerData.password)
        await this.confirmPasswordField.fill(registerData.password)
        await this.checkBox.click();
        await this.submitButton.click()
        const result = await Promise.race([
            this.textAfterRegister.waitFor({ state: "visible", timeout: 5000 }).then(async () => { return { status: "success", message: await this.textAfterRegister.textContent()} }),
            this.toastContainer.waitFor({ state: "visible", timeout: 5000 }).then(async () => { return { status: "error", message: await this.toastContainer.textContent() } }),
        ]).catch(() => { return { status: "unknown", message: "ERROR" } });
        return result;


     /*
         const result = await Promise.race([
    this.textAfterRegister.waitFor({ state: "visible", timeout: 5000 }).then(() => "success"),
    this.toastContainer.waitFor({ state: "visible", timeout: 5000 }).then(() => "error")
  ]).catch(() => "unknown");

  // ============================
  // DECIDE RESULT
  // ============================

  if (result === "success") {
    const message = await this.textAfterRegister.textContent();
    return { status: "success", message };
  }

  if (result === "error") {
    const message = await this.toastContainer.textContent();
    return { status: "error", message };
  }

  return {
    status: "error",
    message: "No success or error message appeared"
  };
}
        */




    }
}
module.exports = { RegisterPage };