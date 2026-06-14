class OrderPage {
    constructor(page) {
        this.page = page;
        this.orderLink = page.locator("[routerlink='/dashboard/myorders']");
        this.orderList = page.locator("tr.ng-star-inserted");
        this.orederedItemDetail = page.locator("[class='col-text -main']");

    }

    async navigateToOredrPage() {
        await this.orderLink.first().click();
        await this.orderList.first().waitFor();
        await this.orderList.first().isVisible();
    }

    async viewOrder(orderId) {
        const countList = await this.orderList.count();
        console.log(countList);
        for (let i = 0; i < countList; i++) {
            const eachOrder = await this.orderList.nth(i).locator("th").textContent();
            console.log(eachOrder);
            if (orderId.includes(eachOrder)) {
                await this.orderList.nth(i).locator("[class='btn btn-primary']").click();
                break;
            }
        }


    }

    async getOrderDetails() {
        await this.orederedItemDetail.waitFor();
        return await this.orederedItemDetail.textContent();
    }
}
module.exports = { OrderPage };