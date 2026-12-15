const {test,expect} = require('@playwright/test')

test ("Popup validations",async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    // await page.goto("http://www.google.com");
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#mousehover").hover();

    const framesPage = page.frameLocator("#courses-iframe");

});

test("Screenshot and Visual comparision", async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await page.screenshot({path: 'screenshot.png'});
await expect(page.locator("#displayed-text")).toBeHidden();

});

/*test("Visual", async({page})=>{

    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

}

); */