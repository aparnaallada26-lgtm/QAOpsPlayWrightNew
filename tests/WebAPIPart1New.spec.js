import{test, expect, request} from "@playwright/test";
const loginPayload = {
    userEmail: "aparnaallada26@gmail.com",
    userPassword: "Swasri11!"
};

test.beforeAll(async()=>{

const apiContext = await request.newContext();
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data: loginPayload
    });
expect((await loginResponse).ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
const token = loginResponseJson.token;
console.log(token);

// await page.locator("#login").click();

});

test.beforeEach(async()=>{


});

test('Client App Login', async({page})=>{

    page.addInitScript(value=>{
        window.localStorage.setItem('token', value);
    },token);
const email = "";
const productName = 'zara Coat 4';
await page.goto("https://rahilshettyacademy.com/client");


});