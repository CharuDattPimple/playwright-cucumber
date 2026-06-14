const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');
const { POManager } = require('../pages/POManager');

Given('Login to Ecommerce website with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    const url = "https://rahulshettyacademy.com/client";
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo(url);
    await loginPage.validLogin(username, password);
});

When('User adds {string} to cart', async function (productName) {
    const dashboardPage = this.poManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(productName);
    await dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in cart', async function (productName) {
    this.cartPage = this.poManager.getCartPage();
    expect(await this.cartPage.checkProductVisibilityInCart(productName)).toBeTruthy();
    await this.cartPage.checkoutItem();
});

When('User enters valid details and place the order', async function () {
    await this.cartPage.placeOrder("ind", "India");
    expect(await this.cartPage.getOrderMessage()).toEqual(" Thankyou for the order. ");
    this.orderId = await this.cartPage.getOrderId();
    console.log("Received OrderId : " + this.orderId);

});

Then('Verify order is present in Order History', async function () {
    const orderPage = this.poManager.getOrderPage();
    await orderPage.navigateToOredrPage();
    await orderPage.viewOrder(this.orderId);
    const orderDetails = await orderPage.getOrderDetails();
    console.log("View Order id : " + orderDetails);
    expect(this.orderId).toContain(orderDetails);
});