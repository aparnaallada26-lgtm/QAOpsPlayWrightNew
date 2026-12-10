class DashboardPage
{
constructor(page)
{
  this.page = page;
  this.products = page.locator(".card-body");
  this.cart = page.locator("[routerlink*='cart']");
  this.orders = page.locator("button[routerlink*='myorders']");
}

async searchProductAddCart(productName)
{
    const product = this.products.filter({
      has: this.page.getByRole("heading", { name: productName, exact: true })
    });
    await product.getByRole("button", { name: /Add To Cart/ }).click();
}
async navigateToCart()
{
    await this.cart.click();
}
async navigateToOrders()
{
    await this.orders.click();
}
}
module.exports = {DashboardPage};