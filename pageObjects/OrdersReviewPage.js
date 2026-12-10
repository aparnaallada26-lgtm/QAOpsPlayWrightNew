class OrdersReviewPage
{
    constructor(page)
    {
        this.page = page;
        this.countryInput = page.locator("[placeholder*='Country']");
        this.countryOptions = page.locator(".ta-results");
        this.submitButton = page.locator(".action__submit");
        this.orderConfirmation = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async searchCountryAndSelect(countryCode, countryName)
    {
        await this.countryInput.pressSequentially(countryCode);
        await this.countryOptions.getByRole("button", {
            name: new RegExp(`${countryName}$`)
        }).click();
    }

    async SubmitAndGetOrderId()
    {
        await this.submitButton.click();
        await this.orderConfirmation.waitFor();
        return this.orderId.innerText();
    }
}

module.exports = {OrdersReviewPage};
