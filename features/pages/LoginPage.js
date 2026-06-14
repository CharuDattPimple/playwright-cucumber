class LoginPage{
constructor(page){
    this.page=page;
    this.email = page.locator("#userEmail");
    this.password = page.locator("#userPassword");
    this.loginBtn = page.locator("[type='submit']");
}
async goTo(url)
{
    await this.page.goto(url);
}
async validLogin(email,password){
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
    await this.page.waitForLoadState('networkidle');
}
}
module.exports = {LoginPage};