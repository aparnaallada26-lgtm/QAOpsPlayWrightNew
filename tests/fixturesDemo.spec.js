import {test, expect, request} from '@playwright/test'

const {customtest} = require("../utils/fixtures.js");


customtest("Fixtures demo", async({authenticatedPage, createOrder})=>
{
//login to applicaiton, create order, and verify if the order is created from the history page
await authenticatedPage.goto("https://rahulshettyacademy.com/client");
 

});