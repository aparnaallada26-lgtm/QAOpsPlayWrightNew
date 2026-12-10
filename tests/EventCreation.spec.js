import {test, expect} from '@playwright/test';

test("Login", async({page})=>
{

    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder("you@email.com").fill("aparnaallada26@getMaxListeners.com");
    await page.locator("#password").fill("Swasri11!");
    await page.getByRole('button').click();

});

// test("Create New Event", async({page})=>
// {



// });