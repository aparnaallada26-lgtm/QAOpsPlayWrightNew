const { test, expect } = require('@playwright/test');
const { OrdersHistoryPage } = require('../pageObjects/OrdersHistoryPage');
// Json -> string -> JS object
const dataset = JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json')));

test('@API GET request returns post details', async ({ request, page }) => {
  const ordersHistoryPage = new OrdersHistoryPage(page);
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.ok()).toBeTruthy();
  const post = await response.json();
  expect(post).toMatchObject({ userId: 1, id: 1 });
});
