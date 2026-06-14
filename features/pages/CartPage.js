class CartPage {
    constructor(page) {
        this.page = page;
        this.cartlist = page.locator("div li");
        this.checkoutBt = page.locator("text=Checkout")
        this.selectCountry = page.locator("[placeholder='Select Country']");
        this.drpdwn = page.locator("[class*='ta-results']");
        this.placeOrderBtn = page.locator(".action__submit");
        this.successMsg = page.locator(".hero-primary");
        this.orederId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async checkProductVisibilityInCart(productName) {
        await this.cartlist.first().waitFor();
        return await this.page.locator(`h3:has-text("${productName}")`).isVisible();
    }

    async checkoutItem() {
        await this.checkoutBt.click();
    }

    async placeOrder(countryCode,CountryName) {
        await this.selectCountry.pressSequentially(countryCode, { delay: 250 });

        await this.drpdwn.waitFor();
        const countOption = await this.drpdwn.locator("button").count();
        console.log(countOption);
        for (let i = 0; i < countOption; i++) {
            const text = await this.drpdwn.locator("button").nth(i).textContent();
            console.log(text);
            if (text.trim() === CountryName) {
                await this.drpdwn.locator("button").nth(i).click();
                break;
            }
        }
        // expect(page.locator(".user__name [type='text']").first()).toHaveText(emailId);
        await this.placeOrderBtn.click();


    }
    async getOrderMessage() {
        return await this.successMsg.textContent();
    }

    async getOrderId(){
        return await this.orederId.textContent();
    }
}
module.exports = { CartPage };