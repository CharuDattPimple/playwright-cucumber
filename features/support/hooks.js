const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber'); 
// const playwright = require('@playwright/test');
const { chromium, firefox, webkit } = require("playwright");
const { POManager } = require('../pages/POManager');

Before(async function () {

    const browserName = process.env.BROWSER || "chromium";

    let browser;

    switch (browserName.toLowerCase()) {

        case "firefox":
            browser = await firefox.launch({ headless: true });
            break;

        case "webkit":
            browser = await webkit.launch({ headless: false });
            break;

        case "edge":
            browser = await chromium.launch({
                channel: "msedge",
                headless: false
            });
            break;

        case "chrome":
            browser = await chromium.launch({
                channel: "chrome",
                headless: false
            });
            break;

        default:
            browser = await chromium.launch({ headless: false });
    }

    this.browser = browser;
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    this.poManager = new POManager(this.page);
});

BeforeStep(function () {

});

AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {

        const screenshot = await this.page.screenshot();

        await attachment(
            "Failed Step Screenshot",
            screenshot,
            "image/png"
        );
    }

});
After(async function () {

    console.log("Execution Finished!");

    if (this.browser) {
        await this.browser.close();
    }

}); 