const base = require('@playwright/test');

const {APIUtils} = require('./APIUtils');
const request = require('@playwright/test');

exports.customtest = base.test.extend(
{
    authenticatedPage : async({browser}, use)=>{
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("aparnaallada26@gmail.com");
        await page.locator("#userPassword").fill("Swasri11!");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await use(page);

    },

    createOrder : async({},use)=>{

        await use(undefined);

    }

}
)