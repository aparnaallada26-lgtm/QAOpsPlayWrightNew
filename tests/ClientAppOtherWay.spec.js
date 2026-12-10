const{test, expect} = require('@playwright/test');

test('client test', async({page})=>
    {

     
    const email = await page.locator('#userEmail');
    const login = await page.locator('#login');
    const cardTitles =await page.locator(".card-body b");

    await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());
    await email.fill("aparnaallada26@gmail.com");
    await page.locator('#userPassword').fill("Swasri11!");
    await login.click();
    await page.waitForLoadState('networkidle');
    
    // await cardTitles.first().waitFor();

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

}

);