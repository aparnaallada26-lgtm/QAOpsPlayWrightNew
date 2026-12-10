import {test, expect} from '@playwright/test';

test('Playwright Special locators', async({page}) =>{

await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams").click();
await page.getByLabel("Employed").click();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("password").fill("abc@123");
await page.getByRole('button',{name:'Submit'}).click();
// step level timeout
await page.getByText("Success! The Form has been submitted successfully!.").isVisible({timeout: 10_000});
await page.getByRole("link",{name:"Shop"}).click();
 

// no need to add name after button below for getbyrole as there is only one Add button
await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole('button').click();
// await page.pause();
});


test('Playwright Test level timeout', async({page}) =>{

// Test global level timeout
test.setTimeout(60000);
// where slowExpect is used that steps takes 9 secs
 const slowExpect = expect.configure({timeout : 9000});

await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams").click();
await page.getByLabel("Employed").click();
await page.getByLabel("Gender").selectOption("Female");
await page.getByPlaceholder("password").fill("abc@123");
await page.getByRole('button',{name:'Submit'}).click();
// step level timeout
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
await page.getByRole("link",{name:"Shop"}).click();
await slowExpect(page.locator(".my-4").first()).toHaveText("Shop Name");

// no need to add name after button below for getbyrole as there is only one Add button
await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole('button').click();
// await page.pause();
});
