import {test, expect, Page, Locator} from '@playwright/test'
export class OrdersReviewPage
{
    page: Page;
    countryInput: Locator;
    countryOptions: Locator;
    submitButton: Locator;
    orderConfirmation: Locator;
    orderId: Locator;
    emailId: Locator;
    constructor(page: Page)
    {
        this.page = page;
        this.countryInput = page.locator("[placeholder*='Country']");
        this.countryOptions = page.locator(".ta-results");
        this.emailId = page.locator(".user__name [type='text']").first();
        this.submitButton = page.locator(".action__submit");
        this.orderConfirmation = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async searchCountryAndSelect(countryCode: string, countryName: string)
    {
        await this.countryInput.pressSequentially(countryCode);
        await this.countryOptions.getByRole("button", {
            name: new RegExp(`${countryName}$`)
        }).click();
    }

    async VerifyEmailId(username: string)
    {
        await expect(this.emailId).toHaveText(username);
    }   
        
    async SubmitAndGetOrderId()
    {
        await this.submitButton.click();
        await this.orderConfirmation.waitFor();
        return this.orderId.innerText();
    }
}

module.exports = {OrdersReviewPage};
